"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";
import { cn } from "@/lib/utils";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/constants/gallery";

type Filter = "All" | GalleryCategory;
const FILTERS: Filter[] = ["All", ...GALLERY_CATEGORIES];

export default function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [index, setIndex] = useState(-1);

  const items = useMemo(
    () =>
      filter === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((i) => i.category === filter),
    [filter],
  );

  const slides = useMemo(
    () =>
      items.map((i) => ({
        src: i.src,
        alt: i.alt,
        width: i.width,
        height: i.height,
        title: i.title,
        description: i.category,
      })),
    [items],
  );

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter gallery by category"
        className="flex flex-wrap justify-center gap-2 mb-10"
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            aria-controls="gallery-grid"
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              filter === f
                ? "bg-primary text-white shadow"
                : "bg-white text-gray-800 hover:bg-gray-100 border border-gray-300",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div
        id="gallery-grid"
        role="tabpanel"
        aria-live="polite"
        className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4"
      >
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Open image: ${item.title}`}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-gray-200 animate-in fade-in duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              loading="lazy"
              className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-4 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="text-xs uppercase tracking-wider text-white/80">
                {item.category}
              </span>
              <span className="text-lg font-semibold text-white">
                {item.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Captions, Counter]}
        counter={{ container: { style: { top: 0, bottom: "unset" } } }}
        controller={{ closeOnBackdropClick: true }}
      />
    </>
  );
}
