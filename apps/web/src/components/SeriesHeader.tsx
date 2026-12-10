import type { ReactElement } from "react";

export interface ISeriesHeaderProps {
  heading?: string;
  intro?: string;
}

export function SeriesHeader({ heading, intro }: ISeriesHeaderProps): ReactElement | null {
  const title = heading?.trim();
  const description = intro?.trim();

  if (!title && !description) {
    return null;
  }

  return (
    <header className="flex w-full flex-col gap-2 px-4 md:px-0" data-series-header>
      {title && (
        <h1 className="break-words text-2xl font-bold tracking-tight sm:text-3xl" data-series-title>
          {title}
        </h1>
      )}
      {description && (
        <p
          className="max-w-3xl whitespace-pre-line break-words text-sm leading-relaxed text-[var(--mantine-color-dimmed)] sm:text-base"
          data-series-description
        >
          {description}
        </p>
      )}
    </header>
  );
}
