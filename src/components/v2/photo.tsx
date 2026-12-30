import Image from "next/image";
import type { CSSProperties } from "react";
import { cx } from "@/components/ui";
import type { Photo } from "@/content/v2";

/** A cropped photo that fills its box, or a labeled placeholder until one is supplied. It opens when it's scrolled to. */
export function V2Photo({ photo, sizes, order = 0, className }: { photo: Photo; sizes: string; order?: number; className?: string }) {
  if (!photo.src) {
    return (
      <div role="img" aria-label={`Photo to come: ${photo.alt}`} className={cx("relative bg-ink-100", className)}>
        <span className="absolute inset-x-3 bottom-3 text-xs text-ink-700">{photo.alt}</span>
      </div>
    );
  }
  return (
    <div data-reveal="photo" style={{ "--i": order } as CSSProperties} className={cx("relative overflow-hidden bg-ink-100", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className="object-cover transition-[scale] duration-1000 ease-out group-hover:scale-105"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
    </div>
  );
}
