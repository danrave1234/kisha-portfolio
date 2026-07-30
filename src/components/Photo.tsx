"use client";

import Image from "next/image";
import { useState } from "react";

type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** CSS object-position, e.g. "50% 85%", to steer the crop toward the subject. */
  objectPosition?: string;
};

/**
 * next/image with a visible fallback. If the file isn't in public/images yet
 * the block stays in the layout and names the file it's waiting for, rather
 * than collapsing or showing a broken-image icon.
 */
export default function Photo({
  src,
  alt,
  sizes,
  priority = false,
  className = "object-cover",
  objectPosition,
}: PhotoProps) {
  const [failed, setFailed] = useState(false);
  const filename = src.split("/").pop();

  if (failed) {
    return (
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-shell px-4 text-center">
        <span className="block h-6 w-6 rounded-full border border-brass-soft" />
        <span className="eyebrow block leading-relaxed">
          Add
          <br />
          {filename}
        </span>
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
      onError={() => setFailed(true)}
    />
  );
}
