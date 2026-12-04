/**
 * `gallery-fields` EmDash native plugin (GON-278): searchable post & podcast picker for `gallery.doc`.
 *
 * Registers:
 * - Field widget `gallery-fields:docPicker` (for `string` fields; schema opts in via `widget: "gallery-fields:docPicker"`).
 * - Private plugin HTTP route `GET /_emdash/api/plugins/gallery-fields/docs` requiring `permission: "content:read"`,
 *   returning a lean list of published posts and podcast episodes sorted by `Europe/Tallinn` date descending.
 */
import { fileURLToPath } from "node:url";
import { definePlugin, type PluginDescriptor } from "emdash";
import {
	collectPublishedDocs,
	DOC_PICKER_WIDGET_ID,
	DOC_PICKER_WIDGET_NAME,
	DOCS_API_PATH,
	DOCS_ROUTE_KEY,
	GALLERY_FIELDS_PLUGIN_ID,
	type DocContentReader,
	type GalleryDocOption,
} from "./docs.ts";

export {
	DOC_PICKER_WIDGET_ID,
	DOC_PICKER_WIDGET_NAME,
	DOCS_API_PATH,
	DOCS_ROUTE_KEY,
	GALLERY_FIELDS_PLUGIN_ID,
};

const VERSION = "0.1.0";
const FIELD_WIDGETS = [
	{ name: DOC_PICKER_WIDGET_NAME, label: "Gallery doc picker", fieldTypes: ["string" as const] },
];

export async function handleDocsRoute(ctx: { content?: DocContentReader }): Promise<{ items: GalleryDocOption[] }> {
	if (!ctx.content) {
		throw new Error("EmDash content API is unavailable for gallery-fields.");
	}
	const items = await collectPublishedDocs(ctx.content);
	return { items };
}

export function createPlugin() {
	return definePlugin({
		id: GALLERY_FIELDS_PLUGIN_ID,
		displayName: "Gallery fields",
		description: "Searchable post and podcast picker for gallery Doc path fields.",
		version: VERSION,
		capabilities: ["content:read"],
		routes: {
			[DOCS_ROUTE_KEY]: {
				permission: "content:read",
				methods: ["GET"],
				handler: async (ctx) => handleDocsRoute({ content: ctx.content as DocContentReader | undefined }),
			},
		},
		admin: { fieldWidgets: FIELD_WIDGETS },
	});
}

export function galleryFields(): PluginDescriptor {
	return {
		id: GALLERY_FIELDS_PLUGIN_ID,
		version: VERSION,
		format: "native",
		entrypoint: fileURLToPath(new URL("./plugin.ts", import.meta.url)),
		adminEntry: fileURLToPath(new URL("./admin.tsx", import.meta.url)),
		fieldWidgets: FIELD_WIDGETS,
	};
}

export default createPlugin;
