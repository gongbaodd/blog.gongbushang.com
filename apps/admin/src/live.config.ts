// EmDash's content API (getEmDashEntry, used by the draft preview pages) reads entries through this live collection (GON-279).
// Without it every lookup fails with `LiveCollectionError: Collection "_emdash" is not a live collection.` Same as apps/web.
import { defineLiveCollection } from "astro:content";
import { emdashLoader } from "emdash/runtime";

export const collections = {
	_emdash: defineLiveCollection({ loader: emdashLoader() }),
};
