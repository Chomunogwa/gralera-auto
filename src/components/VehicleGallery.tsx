"use client";

import { useState } from "react";
import Image from "next/image";
import { VehicleImage } from "@/data/vehicles";

type Props = {
  images: VehicleImage[];
  alt: string;
};

export default function VehicleGallery({ images, alt }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-slate-100 sm:h-96">
        <Image
          key={active}
          src={images[active].url}
          alt={`${alt} — ${images[active].label}`}
          fill
          className="object-cover transition-opacity duration-300"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={active === 0}
        />

        {/* Label chip */}
        <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {images[active].label}
        </span>

        {/* Image counter */}
        <span className="absolute bottom-3 right-3 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {active + 1} / {images.length}
        </span>

        {/* Arrow navigation */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => setActive((p) => (p === 0 ? images.length - 1 : p - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/70"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              onClick={() => setActive((p) => (p === images.length - 1 ? 0 : p + 1))}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/70"
              aria-label="Next image"
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="grid grid-cols-6 gap-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`group relative h-16 overflow-hidden rounded-lg border-2 transition ${
                i === active
                  ? "border-brand shadow-md"
                  : "border-transparent hover:border-brand/40"
              }`}
            >
              <Image
                src={img.url}
                alt={img.label}
                fill
                className={`object-cover transition duration-200 ${
                  i === active ? "opacity-100" : "opacity-70 group-hover:opacity-100"
                }`}
                sizes="120px"
              />
              {i === active && (
                <div className="absolute inset-0 bg-brand/10" />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Label list below thumbnails */}
      <div className="grid grid-cols-3 gap-1 sm:grid-cols-6">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`truncate rounded-md px-2 py-1 text-center text-[10px] font-semibold uppercase tracking-wide transition ${
              i === active
                ? "bg-brand/10 text-brand-dark"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            {img.label}
          </button>
        ))}
      </div>
    </div>
  );
}
