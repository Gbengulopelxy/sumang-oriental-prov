import { useState } from "react";
import { ArrowLeft, ChevronRight, MessageCircle } from "lucide-react";
import {
  ACCENT_CLASSES,
  whatsappLink,
  type Accent,
  type Product,
  type ProductGroup,
  type SubCategory,
} from "@/lib/store";
import { fastImage, preloadOnIntent } from "@/lib/images";

export function SubCategoryView({
  accent,
  sub,
  countryName,
  focus,
  onBack,
  onSelectGroup,
}: {
  accent: Accent;
  sub: SubCategory;
  countryName: string;
  focus: string | undefined;
  onBack: () => void;
  onSelectGroup: (groupSlug: string) => void;
}) {
  const groups = sub.groups ?? [];
  const products = sub.products ?? [];

  return (
    <div className="mt-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">{sub.name}</h2>
          {sub.blurb && <p className="mt-1 max-w-xl text-sm text-muted-foreground">{sub.blurb}</p>}
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
      </div>

      {/* Product Groups / Listings */}
      {groups.length > 0 && (
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-primary">
            Product Listings inside {sub.name}
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((g) => (
              <button
                key={g.slug}
                type="button"
                onClick={() => onSelectGroup(g.slug)}
                {...preloadOnIntent(g.products ?? [])}
                className={
                  "group flex flex-col rounded-2xl border border-border/70 bg-card p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 " +
                  ACCENT_CLASSES[accent].ring
                }
              >
                <div className="flex items-center justify-between">
                  <span
                    className={
                      "inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold " +
                      ACCENT_CLASSES[accent].badge
                    }
                  >
                    <span>{g.name}</span>
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {g.products?.length ?? 0} items
                  </span>
                </div>
                {g.blurb && <p className="mt-3 text-sm text-muted-foreground">{g.blurb}</p>}
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  View products{" "}
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Direct products, if any */}
      {products.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, idx) => (
            <ProductCard
              key={p.slug}
              product={p}
              accent={accent}
              focus={focus}
              subName={sub.name}
              index={idx}
            />
          ))}
        </div>
      )}

      {groups.length === 0 && products.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border/70 bg-secondary/30 p-10 text-center">
          <p className="text-sm font-medium text-foreground">Products coming soon</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            We're adding {sub.name.toLowerCase()} from {countryName} to the catalogue. In the
            meantime, ask us about what you need.
          </p>
          <a
            href={whatsappLink(`Hello Sumang, I'd like to ask about ${sub.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-anim mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <MessageCircle className="h-4 w-4" /> Ask about {sub.name} on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}

export function SubCategoryGroupProducts({
  accent,
  sub,
  group,
  focus,
  onBack,
}: {
  accent: Accent;
  sub: SubCategory;
  group: ProductGroup;
  focus: string | undefined;
  onBack: () => void;
}) {
  const products = group.products ?? [];
  return (
    <div className="mt-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
            <span>{sub.name}</span>
            <ChevronRight className="h-3 w-3 opacity-60" />
            <span>{group.name}</span>
          </div>
          <h2 className="mt-1 text-2xl font-semibold text-foreground">{group.name}</h2>
          {group.blurb && (
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">{group.blurb}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to {sub.name}
        </button>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/70 bg-secondary/30 p-10 text-center">
          <p className="text-sm font-medium text-foreground">Products coming soon</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            We're adding items to this folder. In the meantime, ask us about what you need.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, idx) => (
            <ProductCard
              key={p.slug}
              product={p}
              accent={accent}
              focus={focus}
              subName={`${sub.name} · ${group.name}`}
              index={idx}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ProductSubCategory({
  title,
  blurb,
  products,
  accent,
}: {
  title: string;
  blurb?: string;
  products: Product[];
  accent: Accent;
}) {
  return (
    <div className="mt-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
        {blurb && <p className="mt-1 max-w-xl text-sm text-muted-foreground">{blurb}</p>}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, idx) => (
          <ProductCard
            key={p.slug}
            product={p}
            accent={accent}
            focus={undefined}
            subName={title}
            index={idx}
          />
        ))}
      </div>
    </div>
  );
}

export function ProductCard({
  product,
  accent,
  focus,
  subName,
  index = 0,
}: {
  product: Product;
  accent: Accent;
  focus: string | undefined;
  subName: string;
  index?: number;
}) {
  const isFocus = focus ? product.slug === focus : false;
  const [useOriginal, setUseOriginal] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  const [imgLoaded, setImgLoaded] = useState(false);
  const showImg = Boolean(product.image) && imgOk;
  const original = product.image ?? "";
  const src = useOriginal ? original : fastImage(original);
  return (
    <div
      id={product.slug}
      className={
        "flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all " +
        (isFocus
          ? "border-primary ring-2 " + ACCENT_CLASSES[accent].ring
          : "border-border/70 hover:-translate-y-0.5 hover:shadow-md")
      }
    >
      <div className="relative aspect-square w-full overflow-hidden bg-secondary/40">
        {/* Skeleton shimmer shown until the photo has decoded, so the card
            never looks empty even on a slow connection. */}
        {!imgLoaded && showImg && (
          <div className="absolute inset-0 animate-pulse bg-secondary/60" aria-hidden="true" />
        )}
        {showImg ? (
          <img
            // A photo that is already loaded (preloaded, or finished before the
            // page became interactive) never fires onLoad, so check for it here.
            ref={(el) => {
              if (el?.complete && el.naturalWidth > 0) setImgLoaded(true);
            }}
            src={src}
            alt={product.name}
            width={720}
            height={720}
            loading={index < 6 || isFocus ? "eager" : "lazy"}
            fetchPriority={index < 3 || isFocus ? "high" : "auto"}
            decoding="async"
            onError={() => (src === original ? setImgOk(false) : setUseOriginal(true))}
            onLoad={() => setImgLoaded(true)}
            className="relative h-full w-full object-contain p-3 transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-secondary/40">
            <span className="text-sm text-muted-foreground">Photo coming soon</span>
          </div>
        )}
        {product.size && (
          <span className="absolute top-3 right-3 rounded-md bg-background/90 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
            {product.size}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={"rounded-full px-2.5 py-0.5 font-semibold " + ACCENT_CLASSES[accent].badge}
          >
            {product.category || subName}
          </span>
          {product.brand && (
            <span className="text-muted-foreground font-medium">{product.brand}</span>
          )}
        </div>

        <h3 className="mt-2.5 text-lg font-semibold text-foreground">{product.name}</h3>

        {/* Spec badges for size & origin */}
        <div className="mt-2.5 flex flex-wrap gap-2 text-xs text-muted-foreground">
          {product.size && (
            <span className="inline-flex items-center gap-1 rounded-md bg-secondary/70 px-2 py-0.5 font-medium text-foreground">
              <span className="text-muted-foreground">Size:</span> {product.size}
            </span>
          )}
          {product.origin && (
            <span className="inline-flex items-center gap-1 rounded-md bg-secondary/70 px-2 py-0.5 font-medium text-foreground">
              {product.origin}
            </span>
          )}
        </div>

        {product.description && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        )}

        {product.cookingTips && (
          <div className="mt-3 rounded-lg border border-border/60 bg-secondary/30 p-2.5 text-xs text-foreground/90">
            <span className="font-semibold text-primary">Cooking tip: </span>
            {product.cookingTips}
          </div>
        )}

        <div className="mt-5 pt-2">
          <a
            href={whatsappLink(
              `Hello Sumang, I'd like to order ${product.name} (${product.size || product.category}).`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-anim flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <MessageCircle className="h-4 w-4" /> Order on WhatsApp
          </a>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Category: <span className="font-medium text-foreground">{product.category}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
