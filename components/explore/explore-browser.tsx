"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useLayoutEffect } from "react";
import { CollectionGrid } from "@/components/collection/collection-grid";
import { EmptyState } from "@/components/ui/empty-state";
import type { CollectionSummary } from "@/lib/types";

interface ExploreBrowserProps {
  collections: CollectionSummary[];
  showCategory: boolean;
}

const PAGE_SIZE = 24;

export function ExploreBrowser({ collections, showCategory }: ExploreBrowserProps) {
  const params = useSearchParams();
  const sort = params.get("sort") === "az" ? "az" : "newest";
  const page = Number(params.get("page"));
  const pagesShown = Number.isSafeInteger(page) && page > 0 ? page : 1;
  const visible = useMemo(() => sort === "az"
    ? [...collections].sort((a, b) => a.title.localeCompare(b.title))
    : collections, [collections, sort]);
  const shown = visible.slice(0, pagesShown * PAGE_SIZE);

  useLayoutEffect(() => {
    const y = window.history.state?.catalogScroll;
    if (typeof y === "number") window.scrollTo(0, y);
  }, []);

  function updateView(nextSort: string, nextPage: number) {
    const url = new URL(window.location.href);
    if (nextSort === "az") url.searchParams.set("sort", "az");
    else url.searchParams.delete("sort");
    if (nextPage > 1) url.searchParams.set("page", String(nextPage));
    else url.searchParams.delete("page");
    window.history.replaceState(null, "", url);
  }

  return (
    <div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mt-2 text-sm text-muted">{visible.length} {visible.length === 1 ? "collection" : "collections"}</p>
        </div>
        <div className="flex items-center gap-3">
          <label
            htmlFor="explore-sort"
            className="text-sm text-muted"
          >
            Sort by:
          </label>
          <select
            id="explore-sort"
            value={sort}
            onChange={(event) => updateView(event.target.value, 1)}
            className="rounded-lg border border-divider bg-surface px-3 py-2 text-sm text-foreground transition-colors hover:border-accent/50"
          >
            <option value="newest">Newest</option>
            <option value="az">A–Z</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="mt-6">
        {visible.length > 0 ? (
          <div onClickCapture={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
              window.history.replaceState({ catalogScroll: window.scrollY }, "", window.location.href);
            }
          }}>
            <CollectionGrid collections={shown} showCategory={showCategory} />
          </div>
        ) : (
          <EmptyState message="There are no collections in this category yet. Browse the complete collection list instead." />
        )}
      </div>
      {visible.length > PAGE_SIZE && (
        <div className="mt-10 flex flex-col items-center gap-3">
          <p aria-live="polite" className="text-sm text-muted">{shown.length} of {visible.length}</p>
          {shown.length < visible.length && (
            <button type="button" onClick={() => updateView(sort, pagesShown + 1)}
              className="rounded-full border border-divider px-6 py-2.5 text-sm hover:border-accent">
              Show more
            </button>
          )}
        </div>
      )}
    </div>
  );
}
