/**
 * Searchable combobox field widget for `gallery.doc` (GON-278).
 *
 * Fetches published posts and podcast episodes once from `GET /_emdash/api/plugins/gallery-fields/docs`
 * via `apiFetch` + `parseApiResponse` (`emdash/plugin-utils`) and filters client-side with zero flicker.
 * Never erases or mutates `value` automatically on mount, load, error, or unmatched existing paths.
 */
import { apiFetch, parseApiResponse } from "emdash/plugin-utils";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
	DEFAULT_OPTION_LIMIT,
	DOCS_API_PATH,
	filterDocOptions,
	getOptionOccupiedMonthDay,
	nextActiveIndex,
	parseDocsResponse,
	resolveDocPickerState,
	type GalleryDocOption,
	type OccupiedMonthDaysMap,
} from "./docs.ts";
import "./doc-picker.css";

/** Props EmDash 1.6 passes to a plugin field widget (`resolvePluginFieldWidget`). */
export interface DocPickerWidgetProps {
	value: unknown;
	onChange: (value: string) => void;
	label: string;
	id: string;
	required?: boolean;
	options?: Record<string, unknown>;
	validation?: Record<string, unknown>;
	minimal?: boolean;
}

function kindLabel(kind: GalleryDocOption["kind"]): string {
	return kind === "podcast" ? "Podcast" : "Post";
}

export interface DocPickerOptionItemProps {
	id: string;
	index: number;
	option: GalleryDocOption;
	isSelected: boolean;
	isActive: boolean;
	occupiedMonthDay?: string;
	onHover: () => void;
	onSelect: () => void;
}

export function DocPickerOptionItem({
	id,
	index,
	option,
	isSelected,
	isActive,
	occupiedMonthDay,
	onHover,
	onSelect,
}: DocPickerOptionItemProps) {
	return (
		<li
			id={id}
			role="option"
			aria-selected={isSelected}
			data-active={isActive ? "true" : undefined}
			data-option-index={index}
			className="gb-dp-option"
			onMouseEnter={onHover}
			onMouseDown={(event) => event.preventDefault()}
			onClick={onSelect}
		>
			<div className="gb-dp-option-top">
				<span className={`gb-dp-badge gb-dp-badge--${option.kind}`}>{kindLabel(option.kind)}</span>
				<span className="gb-dp-option-title">{option.title}</span>
				{occupiedMonthDay ? (
					<span className="gb-dp-badge gb-dp-badge--occupied" data-occupied-month-day={occupiedMonthDay}>
						Occupied {occupiedMonthDay}
					</span>
				) : null}
				{option.date ? <span className="gb-dp-date">{option.date}</span> : null}
			</div>
			<span className="gb-dp-doc">{option.doc}</span>
		</li>
	);
}

export function DocPickerWidget({ value, onChange, label, id, required }: DocPickerWidgetProps) {
	const [items, setItems] = useState<GalleryDocOption[]>([]);
	const [occupiedMonthDays, setOccupiedMonthDays] = useState<OccupiedMonthDaysMap>({});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [reloadToken, setReloadToken] = useState(0);

	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [activeIndex, setActiveIndex] = useState(0);

	const containerRef = useRef<HTMLDivElement>(null);
	const listboxRef = useRef<HTMLUListElement>(null);

	useEffect(() => {
		const controller = new AbortController();
		let cancelled = false;
		setLoading(true);
		setError(null);

		apiFetch(DOCS_API_PATH, { signal: controller.signal })
			.then((res) =>
				parseApiResponse<{ items?: unknown; occupiedMonthDays?: unknown }>(
					res,
					"Failed to load posts and podcast episodes",
				),
			)
			.then((data) => {
				if (cancelled) return;
				const parsed = parseDocsResponse(data);
				setItems(parsed.items);
				setOccupiedMonthDays(parsed.occupiedMonthDays);
				setLoading(false);
			})
			.catch((err: unknown) => {
				if (cancelled || controller.signal.aborted) return;
				setError(err instanceof Error ? err.message : "Failed to load posts and podcast episodes");
				setLoading(false);
			});

		return () => {
			cancelled = true;
			controller.abort();
		};
	}, [reloadToken]);

	useEffect(() => {
		if (!open || typeof document === "undefined") return;
		const onPointerDown = (event: MouseEvent) => {
			if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
				setOpen(false);
			}
		};
		document.addEventListener("mousedown", onPointerDown);
		return () => document.removeEventListener("mousedown", onPointerDown);
	}, [open]);

	const state = useMemo(
		() => resolveDocPickerState({ value, loading, error, items }),
		[value, loading, error, items],
	);

	const { options: filtered, totalMatches } = useMemo(
		() => filterDocOptions(items, query, DEFAULT_OPTION_LIMIT),
		[items, query],
	);

	useEffect(() => {
		if (!open) return;
		setActiveIndex((prev) => {
			if (filtered.length === 0) return -1;
			if (prev < 0 || prev >= filtered.length) return 0;
			return prev;
		});
	}, [open, filtered.length]);

	useEffect(() => {
		if (!open || activeIndex < 0 || !listboxRef.current) return;
		const activeEl = listboxRef.current.querySelector<HTMLElement>(`[data-option-index="${activeIndex}"]`);
		activeEl?.scrollIntoView?.({ block: "nearest" });
	}, [open, activeIndex]);

	const listboxId = `${id}-listbox`;
	const activeOptionId = open && activeIndex >= 0 && activeIndex < filtered.length ? `${id}-option-${activeIndex}` : undefined;

	const selectOption = useCallback(
		(option: GalleryDocOption) => {
			onChange(option.doc);
			setQuery("");
			setOpen(false);
		},
		[onChange],
	);

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			if (!open) {
				setOpen(true);
				setActiveIndex(filtered.length > 0 ? 0 : -1);
				return;
			}
			setActiveIndex((prev) => nextActiveIndex(prev, event.key, filtered.length));
			return;
		}
		if (open && (event.key === "Home" || event.key === "End")) {
			event.preventDefault();
			setActiveIndex((prev) => nextActiveIndex(prev, event.key, filtered.length));
			return;
		}
		if (event.key === "Enter" && open) {
			if (activeIndex >= 0 && activeIndex < filtered.length) {
				event.preventDefault();
				selectOption(filtered[activeIndex]!);
			}
			return;
		}
		if (event.key === "Escape" && open) {
			event.preventDefault();
			setOpen(false);
			setQuery("");
		}
	};

	const inputDisabled = state.status === "loading" || state.status === "error";
	const placeholder = state.rawValue
		? "Search posts & podcast episodes to change…"
		: "Search posts & podcast episodes by title, slug, or path…";

	return (
		<div className="gb-dp" ref={containerRef}>
			<label className="gb-dp-label" htmlFor={id}>
				{label}
				{required ? (
					<span className="gb-dp-req" aria-hidden="true">
						{" "}
						*
					</span>
				) : null}
			</label>

			{state.status === "loading" ? (
				<div className="gb-dp-banner" role="status" aria-live="polite">
					<div className="gb-dp-banner-main">
						<span>Loading posts &amp; podcast episodes…</span>
						{state.rawValue ? <code className="gb-dp-doc">{state.rawValue}</code> : null}
					</div>
				</div>
			) : null}

			{state.status === "error" ? (
				<div className="gb-dp-banner gb-dp-banner--error" role="alert">
					<div className="gb-dp-banner-main">
						<span>{error}</span>
						{state.rawValue ? (
							<span className="gb-dp-doc">
								Kept unchanged: <code>{state.rawValue}</code>
							</span>
						) : null}
					</div>
					<button
						type="button"
						className="gb-dp-btn"
						onClick={() => setReloadToken((n) => n + 1)}
					>
						Retry
					</button>
				</div>
			) : null}

			{state.status === "matched" && state.matched ? (
				<div className="gb-dp-card" data-doc-picker-state="matched">
					<div className="gb-dp-card-main">
						<div className="gb-dp-card-row">
							<span className={`gb-dp-badge gb-dp-badge--${state.matched.kind}`}>
								{kindLabel(state.matched.kind)}
							</span>
							<span className="gb-dp-title">{state.matched.title}</span>
							{state.matched.date ? <span className="gb-dp-date">{state.matched.date}</span> : null}
						</div>
						<code className="gb-dp-doc">{state.rawValue}</code>
					</div>
					<button
						type="button"
						className="gb-dp-btn"
						onClick={() => onChange("")}
						aria-label={`Clear ${label}`}
					>
						Clear
					</button>
				</div>
			) : null}

			{state.status === "unmatched" ? (
				<div className="gb-dp-banner gb-dp-banner--warn" role="status" data-doc-picker-state="unmatched">
					<div className="gb-dp-banner-main">
						<span>
							No published post or podcast episode matches <code className="gb-dp-doc">{state.rawValue}</code>.
							Kept unchanged until you pick a replacement.
						</span>
					</div>
					<button
						type="button"
						className="gb-dp-btn"
						onClick={() => onChange("")}
						aria-label={`Clear ${label}`}
					>
						Clear
					</button>
				</div>
			) : null}

			<div className="gb-dp-combobox">
				<input
					id={id}
					type="text"
					className="gb-dp-input"
					role="combobox"
					aria-autocomplete="list"
					aria-expanded={open}
					aria-controls={listboxId}
					aria-activedescendant={activeOptionId}
					autoComplete="off"
					spellCheck={false}
					disabled={inputDisabled}
					placeholder={placeholder}
					value={query}
					onFocus={() => {
						if (!inputDisabled) setOpen(true);
					}}
					onClick={() => {
						if (!inputDisabled) setOpen(true);
					}}
					onChange={(event) => {
						setQuery(event.target.value);
						setOpen(true);
						setActiveIndex(0);
					}}
					onKeyDown={handleKeyDown}
				/>

				{open && !inputDisabled ? (
					<ul
						ref={listboxRef}
						id={listboxId}
						className="gb-dp-listbox"
						role="listbox"
						aria-label={label}
					>
						{filtered.length === 0 ? (
							<li className="gb-dp-empty" role="presentation">
								{query.trim()
									? `No published posts or podcast episodes match "${query.trim()}".`
									: "No published posts or podcast episodes available."}
							</li>
						) : (
							<>
								{filtered.map((option, index) => {
									const isSelected = state.matched?.doc === option.doc;
									const isActive = index === activeIndex;
									const occupiedMonthDay = getOptionOccupiedMonthDay(
										option,
										occupiedMonthDays,
										state.rawValue,
									);
									return (
										<DocPickerOptionItem
											key={option.doc}
											id={`${id}-option-${index}`}
											index={index}
											option={option}
											isSelected={isSelected}
											isActive={isActive}
											occupiedMonthDay={occupiedMonthDay}
											onHover={() => setActiveIndex(index)}
											onSelect={() => selectOption(option)}
										/>
									);
								})}
								{totalMatches > filtered.length ? (
									<li className="gb-dp-hint" role="presentation">
										Showing first {filtered.length} of {totalMatches} matches — type to narrow down.
									</li>
								) : null}
							</>
						)}
					</ul>
				) : null}
			</div>
		</div>
	);
}
