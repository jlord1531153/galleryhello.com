"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";

interface PreviewLightboxProps {
  images: string[];
  title: string;
  /** Index of the image to open, or `null` to keep the overlay closed. */
  activeIndex: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

/**
 * An enlarged view of a public preview image, built on the native
 * `<dialog>` element so that focus trapping, Escape handling, backdrop
 * styling and top-layer rendering all come from the platform.
 */
export function PreviewLightbox({
  images,
  title,
  activeIndex,
  onChange,
  onClose,
}: PreviewLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const open = activeIndex !== null;
  const image = open ? images[activeIndex] : undefined;

  const handleClose = useCallback(() => {
    document.documentElement.style.overflow = "";
    onClose();
  }, [onClose]);

  // Open / close the dialog imperatively so React never owns the `open`
  // attribute — that keeps the element in the top layer reliably.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Restore the scroll lock whenever the overlay goes away — including
  // when the browser closes the dialog itself (Escape key, or the `close`
  // event) rather than React driving the transition.
  useEffect(() => {
    if (!open) {
      document.documentElement.style.overflow = "";
    }
  }, [open]);

  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={title}
      onKeyDown={(event) => {
        if (activeIndex === null) return;
        if (event.key === "ArrowLeft" && activeIndex > 0) onChange(activeIndex - 1);
        if (event.key === "ArrowRight" && activeIndex + 1 < images.length) onChange(activeIndex + 1);
      }}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { touchStart.current = null; }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || activeIndex === null) return;
        const dx = event.changedTouches[0].clientX - start.x;
        const dy = event.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;
        onChange(Math.max(0, Math.min(images.length - 1, activeIndex + (dx < 0 ? 1 : -1))));
      }}
      // Fires when the dialog closes by any means: the close button, the
      // Escape key, or a backdrop click.
      onClose={handleClose}
      onClick={(event) => {
        // A click that lands on the dialog element itself is a backdrop click.
        if (event.target === dialogRef.current) {
          handleClose();
        }
      }}
    >
      {image && activeIndex !== null ? (
        <div className="relative flex h-full w-full items-center justify-center p-4 sm:p-8">
          <Image
            src={image}
            alt={`${title} preview image`}
            width={900}
            height={1200}
            className="h-auto w-auto max-h-full max-w-full object-contain"
            priority
          />
          <div className="absolute bottom-4 flex items-center gap-3 rounded-full bg-background/90 px-2 text-foreground">
            <button type="button" aria-label="Previous image" disabled={activeIndex === 0}
              onClick={() => onChange(activeIndex - 1)} className="size-11 disabled:opacity-30">←</button>
            <span aria-live="polite" className="text-sm tabular-nums">{activeIndex + 1} / {images.length}</span>
            <button type="button" aria-label="Next image" disabled={activeIndex === images.length - 1}
              onClick={() => onChange(activeIndex + 1)} className="size-11 disabled:opacity-30">→</button>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close preview image"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-accent hover:text-background"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 5l10 10" />
              <path d="M15 5L5 15" />
            </svg>
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
