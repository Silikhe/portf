import { useState } from "react";
import type { Picture } from "vite-imagetools";

type ProjectImageProps = {
  image: Picture;
  alt: string;
  placeholder?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  sizes?: string;
  className?: string;
  wrapperClassName?: string;
};

export function ProjectImage({
  image,
  alt,
  placeholder,
  loading = "lazy",
  fetchPriority = "auto",
  sizes = "100vw",
  className = "block h-auto w-full",
  wrapperClassName = "contents",
}: ProjectImageProps) {
  const { img, sources } = image;
  const [failed, setFailed] = useState<string>();
  const retry = failed === img.src;

  return (
    <picture className={wrapperClassName}>
      {!retry && (sources.avif || sources["image/avif"]) && (
        <source type="image/avif" srcSet={sources.avif ?? sources["image/avif"]} sizes={sizes} />
      )}
      <img
        src={img.src}
        srcSet={retry ? undefined : (sources.webp ?? sources["image/webp"])}
        sizes={sizes}
        width={img.w}
        height={img.h}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        style={placeholder ? { backgroundColor: placeholder } : undefined}
        className={className}
        onError={() => setFailed(img.src)}
      />
    </picture>
  );
}
