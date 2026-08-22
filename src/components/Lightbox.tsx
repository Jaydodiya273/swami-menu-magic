import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";
import type { GalleryItem } from "@/data/gallery";

export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % items.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onNavigate]);

  const item = index === null ? undefined : items[index];
  if (index === null || !item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 rounded-full bg-background/90 p-2 text-foreground"
      >
        <X className="size-5" />
      </button>

      <button
        type="button"
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((index - 1 + items.length) % items.length);
        }}
        className="absolute left-3 rounded-full bg-background/90 p-2 text-foreground"
      >
        <ChevronLeft className="size-5" />
      </button>

      <figure onClick={(e) => e.stopPropagation()} className="max-w-3xl">
        <img
          src={item.src}
          alt={item.alt}
          className="max-h-[75vh] w-full rounded-lg object-contain"
        />
        <figcaption className="mt-3 text-center text-sm text-background">
          {item.alt}
        </figcaption>
      </figure>

      <button
        type="button"
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((index + 1) % items.length);
        }}
        className="absolute right-3 rounded-full bg-background/90 p-2 text-foreground"
      >
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
}
