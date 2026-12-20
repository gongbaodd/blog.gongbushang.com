/**
 * Post-duplicate cleanup for legacy identifier fields (GON-280).
 *
 * EmDash 1.6.0's `ContentRepository.duplicate()` copies every custom field verbatim (`legacy_id`,
 * `legacy_date`) and `handleContentDuplicate` runs no plugin hooks. On `posts`, those fields use
 * the `post-fields:hidden` widget, so the editor silently preserves copied values across saves and
 * breaks the public site build with `duplicate post id` once the copy is published. `podcasts` and
 * `gallery` also declare `legacy_id` and exhibit the same copy behavior.
 *
 * `middleware.ts` intercepts successful `POST /_emdash/api/content/:collection/:id/duplicate`
 * responses for those collections, nulls the legacy fields (and `gallery.doc`, GON-512) in Postgres
 * (and any draft revision snapshot, defensively) and rewrites the JSON response payload so the editor
 * never holds stale values in form state.
 */

export const DUPLICATE_CLEAR_FIELDS = {
	posts: ["legacy_id", "legacy_date"],
	podcasts: ["legacy_id"],
	gallery: ["legacy_id", "doc"],
} as const;

export type DuplicateCollection = keyof typeof DUPLICATE_CLEAR_FIELDS;

const DUPLICATE_ROUTE_RE = /^\/_emdash\/api\/content\/([^/]+)\/[^/]+\/duplicate\/?$/;

export interface ClearDuplicateFieldsArgs {
	collection: DuplicateCollection;
	itemId: string;
	draftRevisionId: string | null;
	fields: readonly string[];
}

export interface DuplicateCleanupStore {
	clearFields(args: ClearDuplicateFieldsArgs): Promise<void>;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Matches a normalized (lowercase, decoded, slash-collapsed) pathname against
 * `/_emdash/api/content/:collection/:id/duplicate` and returns the collection only if it has
 * legacy fields to clear.
 */
export function matchDuplicateCollection(normalizedPathname: string): DuplicateCollection | null {
	const match = DUPLICATE_ROUTE_RE.exec(normalizedPathname);
	if (!match) return null;
	const collection = match[1];
	if (collection && Object.hasOwn(DUPLICATE_CLEAR_FIELDS, collection)) {
		return collection as DuplicateCollection;
	}
	return null;
}

/** Kysely-backed store over EmDash's `ec_<collection>` and `revisions` tables (`locals.emdash.db`). */
// oxlint-disable-next-line typescript/no-explicit-any -- structural: Kysely is not a direct dependency of this app
export function kyselyDuplicateStore(db: any): DuplicateCleanupStore {
	return {
		async clearFields({ collection, itemId, draftRevisionId, fields }) {
			// `collection` is narrowed to keys of DUPLICATE_CLEAR_FIELDS (posts | podcasts | gallery).
			const tableName = `ec_${collection}`;
			const updates: Record<string, null> = {};
			for (const field of fields) {
				updates[field] = null;
			}
			await db.updateTable(tableName).set(updates).where("id", "=", itemId).execute();

			// EmDash 1.6.0's `duplicate()` creates drafts with `draft_revision_id = null`, so no
			// revision row normally exists yet. Clear it too if present so a future EmDash change
			// cannot re-hydrate stale legacy fields from a draft snapshot on publish.
			if (draftRevisionId) {
				const rev = await db
					.selectFrom("revisions")
					.select(["id", "data"])
					.where("id", "=", draftRevisionId)
					.where("collection", "=", collection)
					.where("entry_id", "=", itemId)
					.executeTakeFirst();
				if (rev && rev.data !== undefined && rev.data !== null) {
					let parsed: unknown;
					if (typeof rev.data === "string") {
						parsed = JSON.parse(rev.data);
					} else {
						parsed = rev.data;
					}
					if (isPlainRecord(parsed)) {
						let changed = false;
						for (const field of fields) {
							if (Object.hasOwn(parsed, field) && parsed[field] !== null) {
								parsed[field] = null;
								changed = true;
							}
						}
						if (changed) {
							await db
								.updateTable("revisions")
								.set({ data: JSON.stringify(parsed) })
								.where("id", "=", draftRevisionId)
								.where("collection", "=", collection)
								.where("entry_id", "=", itemId)
								.execute();
						}
					}
				}
			}
		},
	};
}

function cleanupErrorResponse(): Response {
	return Response.json(
		{
			success: false,
			error: {
				code: "DUPLICATE_CLEANUP_FAILED",
				message: "Duplicated entry was created, but clearing legacy fields failed.",
			},
		},
		{
			status: 500,
			headers: { "Cache-Control": "private, no-store" },
		},
	);
}

/**
 * Inspects a response from EmDash's duplicate endpoint. For successful 2xx JSON responses carrying
 * `{ success: true, data: { item: { id, ... } } }`, nulls the collection's legacy fields in both
 * the database and the returned JSON body. Non-2xx or unexpected responses pass through untouched.
 */
export async function cleanDuplicateResponse(args: {
	collection: DuplicateCollection;
	response: Response;
	store: DuplicateCleanupStore | undefined;
}): Promise<Response> {
	const { collection, response, store } = args;
	if (response.status < 200 || response.status >= 300) {
		return response;
	}

	let body: unknown;
	try {
		body = await response.clone().json();
	} catch {
		return response;
	}

	if (!isPlainRecord(body) || body.success !== true) {
		return response;
	}
	const dataEnvelope = body.data;
	if (!isPlainRecord(dataEnvelope)) {
		return response;
	}
	const item = dataEnvelope.item;
	if (!isPlainRecord(item) || typeof item.id !== "string" || item.id.trim().length === 0) {
		return response;
	}

	const fields = DUPLICATE_CLEAR_FIELDS[collection];
	const draftRevisionId =
		typeof item.draftRevisionId === "string" && item.draftRevisionId.trim().length > 0
			? item.draftRevisionId
			: null;

	if (!store) {
		console.error(
			`[duplicate-cleanup] Missing database store after duplicating ${collection}/${item.id}`,
		);
		return cleanupErrorResponse();
	}

	try {
		await store.clearFields({
			collection,
			itemId: item.id,
			draftRevisionId,
			fields,
		});
	} catch (error) {
		console.error(
			`[duplicate-cleanup] Failed to clear ${fields.join(", ")} on duplicated ${collection}/${item.id}:`,
			error,
		);
		return cleanupErrorResponse();
	}

	const itemData = item.data;
	if (isPlainRecord(itemData)) {
		for (const field of fields) {
			itemData[field] = null;
		}
	}
	for (const field of fields) {
		if (Object.hasOwn(item, field)) {
			item[field] = null;
		}
	}

	const headers = new Headers(response.headers);
	headers.delete("content-length");
	headers.delete("content-encoding");
	if (!headers.has("content-type")) {
		headers.set("content-type", "application/json; charset=utf-8");
	}

	return new Response(JSON.stringify(body), {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
}
