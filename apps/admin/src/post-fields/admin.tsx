/**
 * Admin entry of the `post-fields` plugin (GON-269, GON-276).
 *
 * EmDash resolves `post-fields:hidden` to `fields.hidden` and renders it in place of the default input. Rendering nothing hides
 * the field while the editor keeps its value in form state, so a save sends it back unchanged.
 *
 * For `posts.legacy_id` (`id === "field-legacy_id"`), the widget also mounts a zero-DOM `PostSlugValidator` effect that watches
 * EmDash's built-in slug input (`input[data-settings-field="slug"]`), validates it live against `POST_SLUG_RE` / `isValidPostSlug`,
 * displays an inline error when invalid, blocks draft form submission, and exempts imported posts with a non-empty `legacy_id`
 * (GON-271).
 */
import { useEffect, useRef } from "react";
import "./post-slug-validation.css";
import { attachPostSlugValidator, isPostsEditorLocation, type SlugValidatorHandle } from "./slug-validator.ts";

export interface HiddenFieldProps {
	id?: string;
	value?: unknown;
	onChange?: (value: unknown) => void;
	label?: string;
	required?: boolean;
	options?: Record<string, unknown>;
	validation?: Record<string, unknown>;
	minimal?: boolean;
}

export const LEGACY_ID_FIELD_ID = "field-legacy_id";

export function PostSlugValidator({ legacyId }: { legacyId?: unknown }) {
	const handleRef = useRef<SlugValidatorHandle | null>(null);
	const latestLegacyIdRef = useRef<unknown>(legacyId);
	latestLegacyIdRef.current = legacyId;

	useEffect(() => {
		if (typeof document === "undefined") return;
		if (typeof window !== "undefined" && !isPostsEditorLocation(window.location.pathname)) return;
		const handle = attachPostSlugValidator({ doc: document, legacyId: latestLegacyIdRef.current });
		handleRef.current = handle;
		return () => {
			handle.destroy();
			if (handleRef.current === handle) handleRef.current = null;
		};
	}, []);

	useEffect(() => {
		handleRef.current?.updateLegacyId(legacyId);
	}, [legacyId]);

	return null;
}

export const HiddenField = (props?: HiddenFieldProps) => {
	if (props?.id === LEGACY_ID_FIELD_ID) {
		return <PostSlugValidator legacyId={props.value} />;
	}
	return null;
};

export const fields = {
	hidden: HiddenField,
};
