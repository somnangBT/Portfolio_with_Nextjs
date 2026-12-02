"use client";

import React, { useEffect, useRef, useState } from "react";
import Image, { ImageProps } from "next/image";

interface SmartImageProps extends ImageProps {
  wrapperClassName?: string;
  shimmerClassName?: string;
}

/**
 * Image wrapper displaying a soft shimmer placeholder while loading and
 * fading cleanly to full opacity once decoded (handles cached SSR loads safely).
 */
export default function SmartImage({
  wrapperClassName = "relative h-full w-full",
  shimmerClassName = "bg-zinc-200/75",
  className = "",
  alt,
  src,
  onLoad,
  ...props
}: SmartImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
        setLoaded(true);
      } else {
        setLoaded(false);
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [src]);

  return (
    <div className={wrapperClassName}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 animate-pulse ${shimmerClassName}`}
        />
      )}
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        className={`transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        {...props}
      />
    </div>
  );
}
