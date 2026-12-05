"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Category = { key: string; label: string; count: number };

function CategoryLinks({ categories, active }: { categories: Category[]; active?: string }) {
  const items = [{ key: "all", label: "All collections", count: undefined }, ...categories];

  return items.map(({ key, label, count }) => (
    <Link
      key={key}
      href={key === "all" ? "/explore" : `/explore/${key}`}
      aria-current={key === active ? "page" : undefined}
      className="shrink-0 border-b-2 border-transparent py-2.5 text-sm text-muted hover:text-foreground aria-[current=page]:border-accent aria-[current=page]:text-foreground"
    >
      {label}{count !== undefined && <sup className="ml-1">{count}</sup>}
    </Link>
  ));
}

export function Header({ categories }: { categories: Category[] }) {
  const path = usePathname().replace(/\/$/, "");
  const active = path === "/explore" ? "all" : path.split("/explore/")[1];
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <header
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
      className="sticky top-0 z-40 border-b border-divider bg-background/95 backdrop-blur-sm">
      <div className="container-page flex min-h-14 items-center justify-between gap-4 sm:min-h-16 sm:gap-8">
        <Link href="/" onClick={() => setOpen(false)} className="shrink-0 brand-wordmark hover:opacity-80">
          GALLERY <span className="text-accent">HELLO.</span>
        </Link>
        <button
          ref={button}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="category-navigation"
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center lg:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
        <nav
          id="category-navigation"
          aria-label="Collections by style"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
          }}
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[70dvh] flex-col overflow-y-auto border-b border-divider bg-background px-4 py-2 lg:static lg:flex lg:min-w-0 lg:flex-row lg:items-center lg:gap-6 lg:overflow-x-auto lg:whitespace-nowrap lg:border-0 lg:bg-transparent lg:p-0`}
        >
          <CategoryLinks categories={categories} active={active} />
        </nav>
      </div>
    </header>
  );
}
