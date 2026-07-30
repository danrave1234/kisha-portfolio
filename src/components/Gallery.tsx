"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { profile } from "@/content/profile";
import Photo from "./Photo";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Gallery() {
  const photos = profile.gallery;
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) =>
      setActive((cur) =>
        cur === null ? cur : (cur + dir + photos.length) % photos.length,
      ),
    [photos.length],
  );

  useEffect(() => {
    if (active === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  if (photos.length === 0) return null;

  return (
    <section
      id="gallery"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <SectionHeading
        index="03"
        title="On the job"
        lead="Photographs from the counter and the reception desk."
      />

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {photos.map((photo, i) => (
          <Reveal key={photo.src} delay={i * 100} media>
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group block w-full text-left"
            >
              <span
                className={`relative block w-full overflow-hidden rounded-sm bg-shell transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 ${
                  photo.portrait ? "aspect-[4/5]" : "aspect-[4/3]"
                }`}
              >
                <Photo
                  src={photo.src}
                  alt={photo.alt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </span>
              <span className="mt-3 block text-sm text-muted transition-colors group-hover:text-ink">
                {photo.caption}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {active !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[active].alt}
          onClick={close}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink/92 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center text-2xl font-light text-ivory/70 transition-colors hover:text-ivory sm:right-8 sm:top-8"
          >
            &times;
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[78vh] w-full max-w-3xl"
          >
            <div className="relative mx-auto h-[70vh] w-full">
              <Image
                src={photos[active].src}
                alt={photos[active].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center text-sm text-ivory/70">
              {photos[active].caption}
            </p>
          </div>

          {photos.length > 1 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex items-center gap-6"
            >
              <button
                type="button"
                onClick={() => step(-1)}
                className="px-4 py-2 text-sm text-ivory/70 transition-colors hover:text-ivory"
              >
                ← Previous
              </button>
              <span className="text-xs text-ivory/40">
                {active + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                className="px-4 py-2 text-sm text-ivory/70 transition-colors hover:text-ivory"
              >
                Next →
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
