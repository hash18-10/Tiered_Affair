"use client";

import Image from "next/image";
import { useState } from "react";
import { Snowflake } from "lucide-react";

interface ProductImageProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}

/** Falls back to a branded placeholder if the image file is missing. */
export function ProductImage({ src, alt, sizes, priority = false }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-champagne/30 to-burgundy/20 text-forest/60"
      >
        <Snowflake className="h-10 w-10" aria-hidden="true" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
      priority={priority}
      unoptimized={src.endsWith(".svg")}
      onError={() => setFailed(true)}
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}
