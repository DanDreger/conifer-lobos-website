import Image from "next/image";
import { urlFor } from "@/lib/sanity";

interface Props {
  /** Sanity image object — may be undefined/null when no photo is uploaded */
  photo?: { asset?: unknown; alt?: string } | null;
  alt: string;
  /** Pixel dimensions passed to the Sanity URL builder when a real photo exists */
  sanityWidth?: number;
  sanityHeight?: number;
  className?: string;
}

/**
 * Renders a Sanity photo when present; falls back to the neutral silhouette
 * placeholder otherwise. Always uses fill layout — parent must be `position: relative`.
 */
export default function PersonImage({
  photo,
  alt,
  sanityWidth = 400,
  sanityHeight = 400,
  className = "object-cover object-top",
}: Props) {
  if (photo?.asset) {
    return (
      <Image
        src={urlFor(photo).width(sanityWidth).height(sanityHeight).fit("crop").url()}
        alt={alt}
        fill
        unoptimized
        className={className}
      />
    );
  }

  return (
    <Image
      src="/placeholder-headshot.svg"
      alt={alt}
      fill
      unoptimized
      className={className}
    />
  );
}
