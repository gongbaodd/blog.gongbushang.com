/**
 * First-admin setup gate & noindex middleware for the Node admin app (D11, D12).
 *
 * The Cloudflare Access check lives in outer.ts (EmDash `middleware.outer`), which runs before EmDash itself.
 *
 * EmDash has no built-in lock on the setup wizard: on a fresh DB the first visitor to
 * /_emdash/admin/setup who completes passkey registration becomes admin. This gate returns 404 for the
 * setup page and setup API unless the visitor presents `process.env.SETUP_TOKEN`, first as
 * `?setup_token=...` (which sets an httpOnly cookie holding `<exp>.<HMAC-SHA256>`, never the raw secret, and rejected server-side after exp, then
 * redirects to the clean URL with `Cache-Control: no-store` and `Referrer-Policy: no-referrer`) and afterwards via
 * that cookie (SEC-15). No SETUP_TOKEN configured => setup is closed (fail closed), except in `astro dev`.
 */
import { defineMiddleware } from "astro:middleware";
import { normalizePath } from "../../web/src/lib/lockdown.ts";
import {
	SETUP_GATE_COOKIE,
	SETUP_GATE_TTL_SECONDS,
	hardenSetupRedirect,
	issueSetupGateCookie,
	matches,
	shouldUseSecureCookie,
	verifySetupGateCookie,
} from "../../web/src/lib/setup-gate.ts";
import {
	cleanDuplicateResponse,
	kyselyDuplicateStore,
	matchDuplicateCollection,
	type DuplicateCleanupStore,
} from "./duplicate-cleanup.ts";
import { NOINDEX, withNoindex } from "./robots.ts";
import { guardGalleryRestore, type GalleryRestoreGuardContext } from "./gallery-fields/restore-guard.ts";
import { guardPostDraftSlug, type DraftSlugGuardContext } from "./post-fields/draft-slug-guard.ts";

export { SETUP_GATE_COOKIE, issueSetupGateCookie, matches, verifySetupGateCookie };
const GATED = [/^\/_emdash\/admin\/setup(\/|$)/, /^\/_emdash\/api\/setup(\/|$)/];

export interface AdminMiddlewareEnv {
	SETUP_TOKEN?: string;
	SITE_ENV?: string;
}

export interface AdminMiddlewareOptions {
	getEnv?: () => AdminMiddlewareEnv;
	isDev?: boolean;
	/** Test seam: how to clear legacy fields on duplicated entries (default: `locals.emdash.db`). */
	getDuplicateStore?: (locals: unknown) => DuplicateCleanupStore | undefined;
}

function defaultDuplicateStore(locals: unknown): DuplicateCleanupStore | undefined {
	const db = (locals as { emdash?: { db?: unknown } } | undefined)?.emdash?.db;
	return db ? kyselyDuplicateStore(db) : undefined;
}

/**
 * SEC-06: the admin is never indexable, in any environment (SITE_ENV=production included). outer.ts sets the same header on
 * every response it sees; this covers responses produced here directly.
 */
async function withRobots(next: () => Promise<Response>): Promise<Response> {
	return withNoindex(await next());
}

/** Shared with apps/web's Worker lockdown (`normalizePath`): decode, lowercase, collapse slashes. */
export const normalize = normalizePath;

const defaultIsDev = Boolean(
	import.meta.env.DEV && !import.meta.env.VITEST && process.env.NODE_ENV !== "test",
);

export function createAdminMiddleware(options: AdminMiddlewareOptions = {}) {
	const getEnv = options.getEnv ?? (() => process.env as AdminMiddlewareEnv);
	const isDev = options.isDev ?? defaultIsDev;
	const getDuplicateStore = options.getDuplicateStore ?? defaultDuplicateStore;

	return defineMiddleware(async (context, next) => {
		const env = getEnv();
		const pathname = normalize(context.url.pathname);
		if (pathname === null) return new Response("Bad request", { status: 400 });

		// GON-280: EmDash's duplicate endpoint copies custom fields verbatim (including hidden legacy_id /
		// legacy_date) and runs no plugin hooks. Clear them on the new draft before returning to the editor.
		if (context.request.method.toUpperCase() === "POST") {
			const duplicateCollection = matchDuplicateCollection(pathname);
			if (duplicateCollection) {
				const res = await next();
				return withNoindex(
					await cleanDuplicateResponse({
						collection: duplicateCollection,
						response: res,
						store: getDuplicateStore(context.locals),
					}),
				);
			}
		}

		if (!GATED.some((re) => re.test(pathname))) {
			const slugRejection = await guardPostDraftSlug(context as unknown as DraftSlugGuardContext, pathname);
			if (slugRejection) return withNoindex(slugRejection);
			const galleryRestoreRejection = await guardGalleryRestore(
				context as unknown as GalleryRestoreGuardContext,
				pathname,
			);
			if (galleryRestoreRejection) return withNoindex(galleryRestoreRejection);
			return withRobots(next);
		}
		if (isDev) return withRobots(next);

		const secret = env.SETUP_TOKEN;
		if (!secret) return withNoindex(new Response("Not found", { status: 404 }));

		const queryToken = context.url.searchParams.get("setup_token");
		if (queryToken && (await matches(queryToken, secret))) {
			context.cookies.set(SETUP_GATE_COOKIE, await issueSetupGateCookie(secret), {
				path: "/_emdash/",
				httpOnly: true,
				// Secure on https and on every non-loopback origin; plain http://localhost only (Safari drops Secure cookies there).
				secure: shouldUseSecureCookie(context.url),
				sameSite: "strict",
				maxAge: SETUP_GATE_TTL_SECONDS,
			});
			const clean = new URL(context.url);
			clean.searchParams.delete("setup_token");
			return hardenSetupRedirect(context.redirect(clean.pathname + clean.search, 302), { "X-Robots-Tag": NOINDEX });
		}
		if (await verifySetupGateCookie(context.cookies.get(SETUP_GATE_COOKIE)?.value, secret)) {
			return withRobots(next);
		}
		return withNoindex(new Response("Not found", { status: 404 }));
	});
}

export const onRequest = createAdminMiddleware();
