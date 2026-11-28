"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { albums, galleryFilters, galleryImages, type GalleryCategory } from "@/content/gallery";

export function GalleryBrowser() {
  const params = useSearchParams();
  const requested = params.get("filter");
  const initial = galleryFilters.some((filter) => filter.id === requested) ? (requested as "all" | GalleryCategory) : "all";
  const [filter, setFilter] = useState<"all" | GalleryCategory>(initial);
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const visible = galleryImages.filter((image) => filter === "all" || image.category === filter);
  const visibleAlbums = albums.filter((album) => {
    if (filter === "all") return true;
    const category = album.images[0]?.category ?? "rooms";
    return category === filter;
  });

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") setOpen((value) => (value === null ? value : (value + 1) % visible.length));
      if (event.key === "ArrowLeft") setOpen((value) => (value === null ? value : (value - 1 + visible.length) % visible.length));
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, visible.length]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="toolbar" aria-label="Gallery filters">
        {galleryFilters.map((item) => (
          <button key={item.id} type="button" className={`min-h-12 px-4 text-sm ${filter === item.id ? "bg-gold-deep text-paper" : "border border-line bg-paper text-forest"}`} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      {filter === "catering" ? (
        <p className="mt-8 max-w-xl border border-dashed border-gold bg-paper p-5 text-sm leading-6">
          Approved food photography is not on the current website. Signature dishes and live counters will be added after the kitchen confirms them.
        </p>
      ) : null}

      {visible.length ? (
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {visible.map((image, index) => (
            <li key={`${image.src}-${image.album}`}>
              <button type="button" className="group relative block aspect-[4/3] w-full overflow-hidden bg-sand" aria-label={image.alt} onClick={() => setOpen(index)}>
                <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="zoom-img object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : filter !== "catering" ? (
        <p className="mt-8 text-muted">No photographs in this filter yet.</p>
      ) : null}

      {visibleAlbums.length ? (
      <>
      <h2 className="mt-16 font-serif text-4xl text-forest">Albums</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {visibleAlbums.map((album) => (
          <li key={album.slug} className="border border-line bg-paper p-5">
            <h3 className="font-serif text-2xl">{album.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{album.description}</p>
            <Link className="mt-3 inline-flex min-h-11 items-center text-sm underline decoration-gold underline-offset-4" href={`/gallery/${album.slug}/`}>
              Open album
            </Link>
          </li>
        ))}
      </ul>
      </>
      ) : null}

      {open !== null && visible[open] ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/90 p-4" role="dialog" aria-modal="true" aria-labelledby={titleId}>
          <div className="relative w-full max-w-5xl">
            <div className="flex items-center justify-between gap-3 text-ivory">
              <p id={titleId} className="text-sm">{visible[open].alt}</p>
              <button ref={closeRef} type="button" className="min-h-12 px-3" onClick={() => setOpen(null)}>
                Close
              </button>
            </div>
            <div className="relative mt-3 aspect-[4/3] bg-black">
              <Image src={visible[open].src} alt={visible[open].alt} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="mt-3 flex justify-between text-ivory">
              <button type="button" className="min-h-12 px-3" onClick={() => setOpen((value) => (value === null ? value : (value - 1 + visible.length) % visible.length))}>
                Previous
              </button>
              <button type="button" className="min-h-12 px-3" onClick={() => setOpen((value) => (value === null ? value : (value + 1) % visible.length))}>
                Next
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
