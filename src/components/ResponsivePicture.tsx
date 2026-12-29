"use client";

import type { CSSProperties } from "react";
import { useState } from "react";

interface ResponsivePictureProps {
  slug: string;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  eager?: boolean;
  decorative?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function ResponsivePicture({
  slug,
  alt,
  width = 1200,
  height = 900,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  eager = false,
  decorative = false,
  className,
  style,
}: ResponsivePictureProps) {
  const [fallbackToJpg, setFallbackToJpg] = useState(false);
  const basePath = `/images/${slug}`;
  const loadEager = priority || eager;

  return (
    <picture style={{ display: "contents" }}>
      {!fallbackToJpg ? (
        <>
          <source
            type="image/avif"
            srcSet={`${basePath}-640w.avif 640w, ${basePath}-1200w.avif 1200w`}
            sizes={sizes}
          />
          <source
            type="image/webp"
            srcSet={`${basePath}-640w.webp 640w, ${basePath}-1200w.webp 1200w`}
            sizes={sizes}
          />
        </>
      ) : null}
      <img
        src={`${basePath}-1200w.jpg`}
        alt={decorative ? "" : alt}
        width={width}
        height={height}
        loading={loadEager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={loadEager ? "sync" : "async"}
        className={className}
        style={style}
        onError={() => {
          if (!fallbackToJpg) {
            setFallbackToJpg(true);
          }
        }}
      />
    </picture>
  );
}
