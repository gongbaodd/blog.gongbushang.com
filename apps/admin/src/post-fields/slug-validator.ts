/**
 * Client-side DOM controller for inline slug validation in the EmDash posts editor (GON-276).
 *
 * EmDash 1.6.0 renders the built-in slug input inside `ContentSettingsPanel` with `data-settings-field="slug"` and offers no
 * slug-validation prop or hook. The `post-fields:hidden` widget on `posts.legacy_id` mounts inside the same editor and receives
 * the entry's live `legacy_id` value, so it drives this controller to:
 * 1. Validate the slug input while typing via `validateDraftPostSlug` (reusing `POST_SLUG_RE` / `isValidPostSlug`).
 * 2. Display an inline error message directly below the slug input (styled like Kumo's `FieldError`) naming allowed characters.
 * 3. Set HTML5 `setCustomValidity` on the slug input so submitting the editor form ("Save" / "Save draft") is blocked and
 *    EmDash's `onInvalidCapture` automatically reveals the Settings sidebar if collapsed.
 * 4. Exempt imported posts with a non-empty, non-whitespace `legacy_id` (GON-271).
 * 5. Re-bind cleanly if EmDash temporarily unmounts the slug input (e.g. when a block sidebar panel opens) and clean up on unmount.
 */
import { validateDraftPostSlug } from "./slug-rule.ts";

export const SLUG_FIELD_SELECTOR = 'input[data-settings-field="slug"]';
export const EDITOR_CANVAS_SELECTOR = "[data-emdash-editor-canvas]";
export const POST_SLUG_ERROR_ID = "post-fields-slug-error";
export const POST_SLUG_ERROR_ATTR = "data-post-slug-error";
export const POST_SLUG_INVALID_ATTR = "data-post-slug-invalid";

const ERROR_ELEMENT_CLASSES = "col-span-full text-sm leading-snug text-kumo-danger";

/** True when `pathname` is a `posts` editor route (or not a `/content/<collection>` route, e.g. isolated tests). */
export function isPostsEditorLocation(pathname: string): boolean {
	const match = /\/content\/([^/]+)(?:\/|$)/.exec(pathname);
	return match ? match[1] === "posts" : true;
}

export interface SlugValidatorHandle {
	updateLegacyId(legacyId: unknown): void;
	sync(): void;
	destroy(): void;
}

export interface AttachPostSlugValidatorOptions {
	doc?: Document;
	root?: ParentNode | null;
	legacyId?: unknown;
	/** Optional MutationObserver constructor override (for tests or non-browser environments). */
	MutationObserverCtor?: typeof MutationObserver | null;
}

function addDescribedByToken(input: Element, token: string): void {
	const current = input.getAttribute("aria-describedby")?.trim() ?? "";
	const tokens = current ? current.split(/\s+/) : [];
	if (!tokens.includes(token)) {
		tokens.push(token);
		input.setAttribute("aria-describedby", tokens.join(" "));
	}
}

function removeDescribedByToken(input: Element, token: string): void {
	const current = input.getAttribute("aria-describedby")?.trim() ?? "";
	if (!current) return;
	const remaining = current.split(/\s+/).filter((part) => part !== token);
	if (remaining.length === 0) input.removeAttribute("aria-describedby");
	else input.setAttribute("aria-describedby", remaining.join(" "));
}

function findEditorForm(root: ParentNode): HTMLFormElement | null {
	const slugInput = root.querySelector(SLUG_FIELD_SELECTOR);
	const formFromSlug = slugInput?.closest("form");
	if (formFromSlug) return formFromSlug as HTMLFormElement;
	const canvas = root.querySelector(EDITOR_CANVAS_SELECTOR);
	const formFromCanvas = canvas?.closest("form");
	return (formFromCanvas as HTMLFormElement | null) ?? null;
}

function findSlugInput(scope: ParentNode): HTMLInputElement | null {
	const el = scope.querySelector(SLUG_FIELD_SELECTOR);
	return el && el.tagName === "INPUT" ? (el as HTMLInputElement) : null;
}

function isOnlyOurErrorMutation(records: MutationRecord[]): boolean {
	if (records.length === 0) return false;
	for (const record of records) {
		if (record.type !== "childList") return false;
		const touched = [...Array.from(record.addedNodes), ...Array.from(record.removedNodes)];
		if (touched.length === 0) return false;
		for (const node of touched) {
			if (node.nodeType !== 1 || !(node as Element).hasAttribute(POST_SLUG_ERROR_ATTR)) {
				return false;
			}
		}
	}
	return true;
}

/**
 * Attach live slug validation to the posts editor form within `root` (defaults to `document.body ?? document`).
 */
export function attachPostSlugValidator(options: AttachPostSlugValidatorOptions = {}): SlugValidatorHandle {
	const doc = options.doc ?? (typeof document !== "undefined" ? document : undefined);
	if (!doc) {
		return { updateLegacyId() {}, sync() {}, destroy() {} };
	}

	const root: ParentNode = options.root ?? doc.body ?? doc;
	const ObserverCtor =
		options.MutationObserverCtor !== undefined
			? options.MutationObserverCtor
			: typeof MutationObserver !== "undefined"
				? MutationObserver
				: null;

	let legacyId: unknown = options.legacyId;
	let destroyed = false;
	let currentForm: HTMLFormElement | null = null;
	let currentInput: HTMLInputElement | null = null;
	let errorEl: HTMLParagraphElement | null = null;
	let appliedValidity: string | null = null;
	let observer: MutationObserver | null = null;
	let observedNode: Node | null = null;
	let microtaskScheduled = false;

	const clearInputState = (input: HTMLInputElement) => {
		if (appliedValidity !== null) {
			if (!input.validationMessage || input.validationMessage === appliedValidity) {
				input.setCustomValidity("");
			}
			appliedValidity = null;
		}
		if (input.hasAttribute(POST_SLUG_INVALID_ATTR)) {
			input.removeAttribute(POST_SLUG_INVALID_ATTR);
		}
		if (input.getAttribute("aria-invalid") === "true") {
			input.removeAttribute("aria-invalid");
		}
		removeDescribedByToken(input, POST_SLUG_ERROR_ID);
		if (errorEl) {
			errorEl.remove();
			errorEl = null;
		}
	};

	const applyValidation = (input: HTMLInputElement) => {
		const message = validateDraftPostSlug(input.value, legacyId);
		if (!message) {
			clearInputState(input);
			return;
		}

		if (appliedValidity !== message || input.validationMessage !== message) {
			input.setCustomValidity(message);
			appliedValidity = message;
		}
		if (input.getAttribute(POST_SLUG_INVALID_ATTR) !== "true") {
			input.setAttribute(POST_SLUG_INVALID_ATTR, "true");
		}
		if (input.getAttribute("aria-invalid") !== "true") {
			input.setAttribute("aria-invalid", "true");
		}
		addDescribedByToken(input, POST_SLUG_ERROR_ID);

		if (!errorEl) {
			const p = doc.createElement("p");
			p.id = POST_SLUG_ERROR_ID;
			p.setAttribute("role", "alert");
			p.setAttribute("aria-live", "polite");
			p.setAttribute(POST_SLUG_ERROR_ATTR, "true");
			p.className = ERROR_ELEMENT_CLASSES;
			errorEl = p;
		}
		if (errorEl.textContent !== message) {
			errorEl.textContent = message;
		}
		if (errorEl.previousElementSibling !== input || errorEl.parentNode !== input.parentNode) {
			input.insertAdjacentElement("afterend", errorEl);
		}
	};

	const onSlugInputEvent = () => {
		if (destroyed || !currentInput) return;
		applyValidation(currentInput);
	};

	const scheduleSync = () => {
		if (destroyed || microtaskScheduled) return;
		microtaskScheduled = true;
		queueMicrotask(() => {
			microtaskScheduled = false;
			if (!destroyed) sync();
		});
	};

	const onFormInputEvent = (event: Event) => {
		if (destroyed) return;
		if (event.target === currentInput && currentInput) {
			applyValidation(currentInput);
			return;
		}
		// Other field edits (e.g. typing in Title) can update the controlled slug input programmatically.
		scheduleSync();
	};

	const onFormSubmitCapture = (event: Event) => {
		if (destroyed) return;
		sync();
		if (!currentInput) return;
		const message = validateDraftPostSlug(currentInput.value, legacyId);
		if (message) {
			// Ensure native validity is applied right before constraint validation / submit handling.
			applyValidation(currentInput);
			if (!currentInput.checkValidity()) {
				event.preventDefault();
				event.stopPropagation();
				currentInput.reportValidity?.();
			}
		}
	};

	const detachInput = () => {
		if (!currentInput) return;
		currentInput.removeEventListener("input", onSlugInputEvent);
		currentInput.removeEventListener("change", onSlugInputEvent);
		clearInputState(currentInput);
		currentInput = null;
	};

	const detachForm = () => {
		if (!currentForm) return;
		currentForm.removeEventListener("input", onFormInputEvent);
		currentForm.removeEventListener("change", onFormInputEvent);
		currentForm.removeEventListener("submit", onFormSubmitCapture, true);
		currentForm = null;
	};

	const ensureObserving = (target: Node | null) => {
		if (!ObserverCtor || !target || observedNode === target) return;
		observer?.disconnect();
		observer = new ObserverCtor((records) => {
			if (destroyed || isOnlyOurErrorMutation(records)) return;
			sync();
		});
		observer.observe(target, { childList: true, subtree: true });
		observedNode = target;
	};

	const sync = () => {
		if (destroyed) return;

		const nextForm = findEditorForm(root);
		if (nextForm !== currentForm) {
			detachInput();
			detachForm();
			currentForm = nextForm;
			if (currentForm) {
				currentForm.addEventListener("input", onFormInputEvent);
				currentForm.addEventListener("change", onFormInputEvent);
				currentForm.addEventListener("submit", onFormSubmitCapture, true);
			}
		}

		// Observe the form once mounted (narrow scope); otherwise observe root until the form mounts.
		ensureObserving((currentForm as Node | null) ?? (root as Node));

		const nextInput = currentForm ? findSlugInput(currentForm) : findSlugInput(root);
		if (nextInput !== currentInput) {
			detachInput();
			currentInput = nextInput;
			if (currentInput) {
				currentInput.addEventListener("input", onSlugInputEvent);
				currentInput.addEventListener("change", onSlugInputEvent);
			}
		}

		if (currentInput) {
			applyValidation(currentInput);
		}
	};

	sync();

	return {
		updateLegacyId(nextLegacyId: unknown) {
			legacyId = nextLegacyId;
			sync();
		},
		sync,
		destroy() {
			if (destroyed) return;
			destroyed = true;
			observer?.disconnect();
			observer = null;
			observedNode = null;
			detachInput();
			detachForm();
			if (errorEl) {
				errorEl.remove();
				errorEl = null;
			}
		},
	};
}
