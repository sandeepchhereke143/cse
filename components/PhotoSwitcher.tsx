"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/content/venues";
import { PhotoSlot } from "@/components/PhotoSlot";

export function PhotoSwitcher({ photos, emptyLabel }: { photos: Photo[]; emptyLabel: string }) {
  const [index, setIndex] = useState(0);
  if (!photos.length) return <PhotoSlot label={emptyLabel} />;
  const photo = photos[index];
  const several = photos.length > 1;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-deep">
        <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
      </div>
      {several ? (
        <div className="mt-3 flex items-center justify-between gap-3">
          <button type="button" className="min-h-12 border border-forest px-4 text-sm text-forest" onClick={() => setIndex((value) => (value - 1 + photos.length) % photos.length)}>
            Previous photo
          </button>
          <p className="text-sm text-muted" aria-live="polite">
            {index + 1} of {photos.length}
          </p>
          <button type="button" className="min-h-12 border border-forest px-4 text-sm text-forest" onClick={() => setIndex((value) => (value + 1) % photos.length)}>
            Next photo
          </button>
        </div>
      ) : null}
      {several ? (
        <ul className="mt-3 grid grid-cols-4 gap-2">
          {photos.map((item, itemIndex) => (
            <li key={item.src}>
              <button type="button" className={`relative block aspect-[4/3] w-full overflow-hidden ${itemIndex === index ? "ring-2 ring-forest" : ""}`} onClick={() => setIndex(itemIndex)} aria-label={`Show photo ${itemIndex + 1}: ${item.alt}`}>
                <Image src={item.src} alt="" fill sizes="20vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
