"use client";

import { useState } from "react";
import { mapsDirectionsUrl, mapsEmbedUrl } from "@/content/site";

export function MapEmbed() {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-line bg-paper p-5">
      <h2 className="font-serif text-3xl text-forest">Find the resort</h2>
      <p className="mt-2 text-sm leading-6 text-muted">Directions open straight away. The map opens when you ask for it.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a className="btn btn-primary" href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer" data-cta="get-directions">
          Get Directions
        </a>
        {!open ? (
          <button type="button" className="btn btn-ghost text-forest" onClick={() => setOpen(true)}>
            Load map
          </button>
        ) : null}
      </div>
      {open ? (
        <iframe className="mt-5 h-72 w-full border-0" title="Map of Bhandari Farm and Resort, Kanadia Road, Indore" src={mapsEmbedUrl()} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <div className="mt-5 flex h-40 items-end bg-sand/60 p-4 text-sm text-forest">Kanadia Road, By-pass Square, Indore 452003</div>
      )}
    </div>
  );
}
