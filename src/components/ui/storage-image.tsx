import Image from "next/image";

/** Renders Supabase storage and external images without the Next.js optimizer (avoids broken URLs). */
export function StorageImage({
  src,
  alt,
  className,
  width = 800,
  height = 500,
}: {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}) {
  if (!src) return null;

  // Parentheses and special chars in storage paths break the default optimizer.
  const useNative = src.startsWith("data:") || src.includes("/storage/v1/object/");

  if (useNative) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={className} loading="lazy" decoding="async" />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      unoptimized
    />
  );
}
