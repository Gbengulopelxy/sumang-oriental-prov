import optimizedIds from "./optimized-images.json";
import type { FoodSection, Product, SubCategory } from "./store";

const OPTIMIZED = new Set<string>(optimizedIds);

/** The small, fast copy of a photo (made by scripts/optimize-images.mjs).
 *  Photos without a copy yet keep using their original URL. */
export function fastImage(url: string): string {
  const id = url.match(/\/attachments\/([0-9a-f-]{36})\.\w+$/)?.[1];
  return id && OPTIMIZED.has(id) ? `/images/${id}.webp` : url;
}

// Holding on to the Image objects keeps the photos in memory, ready to show.
const preloaded = new Map<string, HTMLImageElement>();

/** Fetch product photos in the background so they're ready before they're needed. */
export function preloadProductImages(
  products: { image?: string | undefined }[],
  priority: "high" | "low" = "low",
): void {
  if (typeof window === "undefined") return;
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  // On data-saver or very slow connections, leave the bandwidth to visible photos.
  if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;

  for (const { image } of products) {
    if (!image) continue;
    const src = fastImage(image);
    // Never fetch full-size originals speculatively.
    if (src === image || preloaded.has(src)) continue;
    const img = new Image();
    img.fetchPriority = priority;
    img.src = src;
    preloaded.set(src, img);
  }
}

/** Start loading a category's photos the moment a customer points at, touches or
 *  tabs to its card, before the click has even finished. */
export function preloadOnIntent(products: Product[]) {
  const preload = () => preloadProductImages(products.slice(0, 12), "high");
  return { onPointerEnter: preload, onPointerDown: preload, onFocus: preload };
}

export function subCategoryProducts(sub: SubCategory): Product[] {
  return [...(sub.products ?? []), ...(sub.groups ?? []).flatMap((g) => g.products ?? [])];
}

export function sectionSubCategories(section: FoodSection): SubCategory[] {
  return [
    ...(section.subCategories ?? []),
    ...(section.countries ?? []).flatMap((c) => c.subCategories ?? []),
  ];
}

/** The first few products of each list, taking turns so every list gets a share. */
export function firstOfEach(lists: Product[][], perList: number, max: number): Product[] {
  const picked: Product[] = [];
  for (let i = 0; i < perList; i++) {
    for (const list of lists) {
      const product = list[i];
      if (product) picked.push(product);
    }
  }
  return picked.slice(0, max);
}
