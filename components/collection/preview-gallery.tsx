"use client";

import Image from "next/image";
import { useState } from "react";
import { PreviewLightbox } from "@/components/collection/preview-lightbox";

interface PreviewGalleryProps {
  images: string[];
  title: string;
}

/**
 * The public preview grid. Clicking an image opens the enlarged view.
 */
export function PreviewGallery({ images, title }: PreviewGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  function tile(index: number, layout: string, sizes: string) {
    return (
      <button key={index} type="button" onClick={() => setActiveIndex(index)}
        aria-label={`Open preview image ${index + 1} of ${images.length}`}
        className={`relative block w-full overflow-hidden bg-surface ${layout}`}>
        <Image src={images[index]} alt={`${title} preview ${index + 1}`} fill
          sizes={sizes} preload={index === 0} className="object-cover object-[center_35%]" />
      </button>
    );
  }

  return (
    <>
      <section id="preview-gallery" aria-label="Collection photographs">
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {tile(0, "col-span-2 aspect-[3/4] sm:col-span-1 sm:row-span-2", "(min-width: 640px) 50vw, 100vw")}
          {images.slice(1, 3).map((_, i) => tile(i + 1, "aspect-[3/4] sm:aspect-auto", "50vw"))}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-3 sm:grid-cols-3 sm:gap-3">
          {images.slice(3).map((_, i) => tile(i + 3, "aspect-[3/4]", "(min-width: 640px) 33vw, 50vw"))}
        </div>
      </section>

      <PreviewLightbox
        images={images}
        title={title}
        activeIndex={activeIndex}
        onChange={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </>
  );
}
