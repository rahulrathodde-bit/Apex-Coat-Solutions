"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";

/**
 * next/image with a graceful branded fallback, so a missing or blocked photo
 * never leaves a broken-image icon on the page.
 */
export default function SmartImage({ alt, className, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-royal to-navy ${className ?? ""}`}
      >
        <ImageOff className="h-8 w-8 text-gold/50" aria-hidden />
      </div>
    );
  }

  return <Image alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
}
