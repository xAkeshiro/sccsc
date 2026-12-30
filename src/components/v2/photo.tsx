import Image from "next/image";
import { cx } from "@/components/ui";
import type { Photo } from "@/content/v2";

/** A cropped photo that fills its box, or a labeled placeholder until one is supplied. */
export function V2Photo({ photo, sizes, eager, className }: { photo: Photo; sizes: string; eager?: boolean; className?: string }) {
  if (!photo.src) {
    return (
      <div role="img" aria-label={`Photo to come: ${photo.alt}`} className={cx("relative bg-ink-100", className)}>
        <span className="absolute inset-x-3 bottom-3 text-xs text-charcoal-soft">{photo.alt}</span>
      </div>
    );
  }
  return (
    <div className={cx("relative overflow-hidden bg-ink-100", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className="object-cover"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
    </div>
  );
}
