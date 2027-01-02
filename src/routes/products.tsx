import { createFileRoute, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { z } from "zod";
import { ArrowLeft, ChevronRight, MessageCircle } from "lucide-react";
import { ProductSearch } from "@/components/product-search";
import {
  SubCategoryView,
  SubCategoryGroupProducts,
  ProductSubCategory,
} from "@/components/product-sub-category";
import {
  firstOfEach,
  preloadOnIntent,
  preloadProductImages,
  sectionSubCategories,
  subCategoryProducts,
} from "@/lib/images";
import {
  ACCENT_CLASSES,
  FOOD_SECTIONS,
  slugify,
  whatsappLink,
  type Accent,
  type Product,
} from "@/lib/store";

const searchSchema = z.object({
  section: z.string().optional(),
  country: z.string().optional(),
  sub: z.string().optional(),
  group: z.string().optional(),
  focus: z.string().optional(),
});

export const Route = createFileRoute("/products")({
  validateSearch: (search) => searchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "Products - Sumang Oriental Store" },
      {
        name: "description",
        content:
          "Browse Asian and African food by country - Nigerian, Ghanaian, Kenyan, Cameroonian, Filipino, Thai, Indian, Korean and Chinese - plus spices and seasonings. Order by WhatsApp or contact form.",
      },
      { property: "og:title", content: "Products - Sumang Oriental Store" },
      {
        property: "og:description",
        content:
          "Browse Asian and African food by country, plus spices and seasonings. Order by WhatsApp, phone or our contact form.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function accentDot(accent: Accent) {
  return ACCENT_CLASSES[accent].dot;
}
function accentSoft(accent: Accent) {
  return ACCENT_CLASSES[accent].soft;
}

function ProductsPage() {
  const {
    section: sectionSlug,
    country: countrySlug,
    sub: subSlug,
    group: groupSlug,
    focus,
  } = Route.useSearch();
  const navigate = useNavigate({ from: "/products" });

  const section = FOOD_SECTIONS.find((s) => s.slug === sectionSlug) ?? null;
  const country = section?.countries?.find((c) => c.slug === countrySlug) ?? null;
  const sub =
    country?.subCategories?.find((s) => s.slug === subSlug) ??
    section?.subCategories?.find((s) => s.slug === subSlug) ??
    null;
  const group = sub?.groups?.find((g) => g.slug === groupSlug) ?? null;

  const goSection = (slug: string) =>
    navigate({
      to: "/products",
      search: {
        section: slug,
        country: undefined,
        sub: undefined,
        group: undefined,
        focus: undefined,
      },
    });
  const goCountry = (slug: string) =>
    navigate({
      to: "/products",
      search: (prev) => ({
        ...prev,
        country: slug,
        sub: undefined,
        group: undefined,
        focus: undefined,
      }),
    });
  const goSub = (slug: string) =>
    navigate({
      to: "/products",
      search: (prev) => ({ ...prev, sub: slug, group: undefined, focus: undefined }),
    });
  const goGroup = (slug: string) =>
    navigate({ to: "/products", search: (prev) => ({ ...prev, group: slug, focus: undefined }) });
  const backToSection = () =>
    navigate({
      to: "/products",
      search: (prev) => ({
        ...prev,
        country: undefined,
        sub: undefined,
        group: undefined,
        focus: undefined,
      }),
    });
  const backToCountry = () =>
    navigate({
      to: "/products",
      search: (prev) => ({ ...prev, sub: undefined, group: undefined, focus: undefined }),
    });
  const backToSub = () =>
    navigate({
      to: "/products",
      search: (prev) => ({ ...prev, group: undefined, focus: undefined }),
    });
  const reset = () =>
    navigate({
      to: "/products",
      search: {
        section: undefined,
        country: undefined,
        sub: undefined,
        group: undefined,
        focus: undefined,
      },
    });

  // Changes on every navigation, even one to the address already open.
  const loadedAt = useRouterState({ select: (state) => state.loadedAt });

  // When a search deep-link carries ?focus=…, scroll that item into view + highlight it.
  useEffect(() => {
    if (!focus) return;
    const el = document.getElementById(focus);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [focus, sectionSlug, countrySlug, subSlug, groupSlug, loadedAt]);

  // Once this view has settled, quietly fetch the photos the customer is likely
  // to see next: the rest of an open list, or the top of each category on offer.
  useEffect(() => {
    let next: Product[];
    if (group) next = group.products ?? [];
    else if (sub)
      next = [
        ...(sub.products ?? []),
        ...firstOfEach(
          (sub.groups ?? []).map((g) => g.products ?? []),
          6,
          36,
        ),
      ];
    else if (country)
      next = firstOfEach((country.subCategories ?? []).map(subCategoryProducts), 6, 36);
    else if (section)
      next = [
        ...(section.products ?? []),
        ...firstOfEach(sectionSubCategories(section).map(subCategoryProducts), 3, 36),
      ];
    else
      next = firstOfEach(
        FOOD_SECTIONS.map((s) => s.products ?? []),
        6,
        24,
      );

    const timer = setTimeout(() => preloadProductImages(next.slice(0, 60)), 300);
    return () => clearTimeout(timer);
  }, [section, country, sub, group]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Heading */}
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">Our range</p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl">
          Asian &amp; African food, by country
        </h1>
        <p className="mt-4 text-muted-foreground">
          Start with a food section, then tap a country to see its catalogue - or search the whole
          range below. This is an overview, not a full inventory, so if you can't see what you need
          just ask and we'll do our best to get it in for you.
        </p>
      </div>

      {/* Search */}
      <div className="mt-8 max-w-2xl">
        <ProductSearch />
      </div>

      {/* Breadcrumb */}
      <nav className="mt-8 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button
          type="button"
          onClick={reset}
          className={
            "rounded-md px-2 py-1 transition-colors " +
            (sectionSlug === undefined
              ? "font-semibold text-foreground"
              : "hover:bg-secondary hover:text-foreground")
          }
        >
          All food
        </button>
        {section && (
          <>
            <ChevronRight className="h-4 w-4 opacity-60" />
            <button
              type="button"
              onClick={backToSection}
              className={
                "rounded-md px-2 py-1 transition-colors " +
                (countrySlug === undefined
                  ? "font-semibold text-foreground"
                  : "hover:bg-secondary hover:text-foreground")
              }
            >
              {section.name}
            </button>
          </>
        )}
        {country && (
          <>
            <ChevronRight className="h-4 w-4 opacity-60" />
            <button
              type="button"
              onClick={backToCountry}
              className={
                "rounded-md px-2 py-1 transition-colors " +
                (subSlug === undefined
                  ? "font-semibold text-foreground"
                  : "hover:bg-secondary hover:text-foreground")
              }
            >
              {country.name}
            </button>
          </>
        )}
        {sub && (
          <>
            <ChevronRight className="h-4 w-4 opacity-60" />
            <button
              type="button"
              onClick={backToSub}
              className={
                "rounded-md px-2 py-1 transition-colors " +
                (groupSlug === undefined
                  ? "font-semibold text-foreground"
                  : "hover:bg-secondary hover:text-foreground")
              }
            >
              {sub.name}
            </button>
          </>
        )}
        {group && (
          <>
            <ChevronRight className="h-4 w-4 opacity-60" />
            <span className="rounded-md px-2 py-1 font-semibold text-foreground">{group.name}</span>
          </>
        )}
      </nav>

      {/* Root - pick a food section */}
      {!section && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FOOD_SECTIONS.map((s) => {
            const a = ACCENT_CLASSES[s.accent];
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() => goSection(s.slug)}
                {...preloadOnIntent(s.products ?? [])}
                className={
                  "group relative overflow-hidden rounded-2xl border border-border/70 bg-card p-6 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 " +
                  a.ring
                }
              >
                <div
                  className={
                    "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-70 " +
                    a.gradient
                  }
                />
                <div className="relative">
                  <span
                    className={
                      "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold " + a.badge
                    }
                  >
                    {s.name}
                  </span>
                  <p className="mt-4 text-sm font-medium text-foreground">{s.tagline}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>

                  {s.countries ? (
                    <div className="mt-5 flex flex-wrap items-center gap-1.5 text-2xl leading-none">
                      {s.countries.map((c) => (
                        <span key={c.slug} aria-hidden="true">
                          {c.flag}
                        </span>
                      ))}
                      <span className="ml-1 text-xs font-medium text-muted-foreground">
                        {s.countries.length} countries
                      </span>
                    </div>
                  ) : (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {s.items?.slice(0, 4).map((it) => (
                        <span
                          key={it}
                          className="rounded-full bg-secondary/70 px-2 py-0.5 text-xs text-secondary-foreground"
                        >
                          {it}
                        </span>
                      ))}
                      <span className="rounded-full bg-secondary/70 px-2 py-0.5 text-xs text-muted-foreground">
                        +{(s.items?.length ?? 0) - 4} more
                      </span>
                    </div>
                  )}

                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Browse{" "}
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Section - country grid (African / Asian food) */}
      {section && section.countries && !country && (
        <div className="mt-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">{section.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{section.blurb}</p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {section.countries.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => goCountry(c.slug)}
                className={
                  "group flex flex-col rounded-2xl border border-border/70 bg-card p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 " +
                  ACCENT_CLASSES[section.accent].ring
                }
              >
                <span className="text-4xl leading-none" aria-hidden="true">
                  {c.flag}
                </span>
                <span className="mt-3 text-base font-semibold text-foreground">{c.name}</span>
                <p className="mt-1 text-sm text-muted-foreground">{c.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <span className={"h-1.5 w-1.5 rounded-full " + accentDot(section.accent)} />
                  {c.items.length} items in catalogue
                </span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  View catalogue{" "}
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Country - sub-categories + flat catalogue */}
      {section && section.countries && country && !sub && (
        <div className="mt-8 space-y-10">
          <div>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-foreground">
                  {country.flag} {country.name} food
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">{country.blurb}</p>
              </div>
              <button
                type="button"
                onClick={backToSection}
                className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            </div>

            {country.subCategories && country.subCategories.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {country.subCategories.map((sc) => (
                  <button
                    key={sc.slug}
                    type="button"
                    onClick={() => goSub(sc.slug)}
                    {...preloadOnIntent(subCategoryProducts(sc))}
                    className={
                      "group flex flex-col rounded-2xl border border-border/70 bg-card p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 " +
                      ACCENT_CLASSES[section.accent].ring
                    }
                  >
                    <span
                      className={
                        "inline-flex w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold " +
                        ACCENT_CLASSES[section.accent].badge
                      }
                    >
                      {sc.name}
                    </span>
                    {sc.blurb && <p className="mt-3 text-sm text-muted-foreground">{sc.blurb}</p>}
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                      <span className={"h-1.5 w-1.5 rounded-full " + accentDot(section.accent)} />
                      {sc.groups
                        ? `${sc.groups.reduce((acc, g) => acc + (g.products?.length ?? 0), 0)} products`
                        : `${sc.products?.length ?? 0} product${(sc.products?.length ?? 0) === 1 ? "" : "s"}`}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      View products{" "}
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                More products coming soon - ask us about anything you need in the meantime.
              </p>
            )}
          </div>

          {/* Flat catalogue - common items (also keeps search deep-link focus working) */}
          <FlatCatalogue
            accent={section.accent}
            title={`Common ${country.name} ingredients`}
            items={country.items}
            onBack={backToSection}
            focus={focus}
          />
        </div>
      )}

      {/* Sub-category drill-down: groups (folders) OR direct product cards */}
      {section && sub && !group && (
        <SubCategoryView
          accent={section.accent}
          sub={sub}
          countryName={country?.name ?? section.name}
          focus={focus}
          onBack={country ? backToCountry : backToSection}
          onSelectGroup={goGroup}
        />
      )}

      {/* Sub-category group (e.g. Beans / Flour or Liquid) */}
      {section && sub && group && (
        <SubCategoryGroupProducts
          accent={section.accent}
          sub={sub}
          group={group}
          focus={focus}
          onBack={backToSub}
        />
      )}

      {/* Stand-alone sections without countries or subcategories (spices, global grains, seasoning) */}
      {section && !section.countries && !section.subCategories && (
        <div className="mt-8">
          {section.products && section.products.length > 0 ? (
            <ProductSubCategory
              title={section.name}
              blurb={section.blurb}
              products={section.products}
              accent={section.accent}
            />
          ) : (
            <FlatCatalogue
              accent={section.accent}
              title={section.name}
              items={section.items ?? []}
              onBack={reset}
              focus={focus}
            />
          )}
        </div>
      )}

      {/* Stand-alone section with direct sub-categories (e.g. Global Pantry Staples) */}
      {section && !section.countries && section.subCategories && !sub && (
        <div className="mt-8 space-y-10">
          <div>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-foreground">{section.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{section.blurb}</p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {section.subCategories.map((sc) => (
                <button
                  key={sc.slug}
                  type="button"
                  onClick={() => goSub(sc.slug)}
                  {...preloadOnIntent(subCategoryProducts(sc))}
                  className={
                    "group flex flex-col rounded-2xl border border-border/70 bg-card p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 " +
                    ACCENT_CLASSES[section.accent].ring
                  }
                >
                  <span
                    className={
                      "inline-flex w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold " +
                      ACCENT_CLASSES[section.accent].badge
                    }
                  >
                    {sc.name}
                  </span>
                  {sc.blurb && <p className="mt-3 text-sm text-muted-foreground">{sc.blurb}</p>}
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                    <span className={"h-1.5 w-1.5 rounded-full " + accentDot(section.accent)} />
                    {sc.groups
                      ? `${sc.groups.reduce((acc, g) => acc + (g.products?.length ?? 0), 0)} products`
                      : `${sc.products?.length ?? 0} product${(sc.products?.length ?? 0) === 1 ? "" : "s"}`}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    View products{" "}
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <FlatCatalogue
            accent={section.accent}
            title={`Common ${section.name} items`}
            items={section.items ?? []}
            onBack={reset}
            focus={focus}
          />
        </div>
      )}

      {/* Help band */}
      <div className="mt-14 rounded-2xl border border-border/70 bg-secondary/40 p-8 text-center sm:p-10">
        <h2 className="text-xl font-semibold text-foreground">
          Looking for something we haven't listed?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
          We carry more than we can list online. Drop us a message with what you need and we'll let
          you know if we have it or can order it in.
        </p>
        <a
          href={whatsappLink("Hello Sumang, do you stock...")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-anim mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <MessageCircle className="h-4 w-4" /> Message us on WhatsApp
        </a>
      </div>
    </div>
  );
}

function FlatCatalogue({
  accent,
  title,
  items,
  onBack,
  focus,
}: {
  accent: Accent;
  title: string;
  items: string[];
  onBack: () => void;
  focus: string | undefined;
}) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">{title}</h2>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            An overview of what we typically stock - search above or ask if you need something
            specific.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const id = slugify(item);
          const isFocus = focus ? id === focus : false;
          return (
            <div
              key={item}
              id={id}
              className={
                "flex items-center gap-2.5 rounded-lg border px-3.5 py-3 text-sm text-foreground/90 transition-colors " +
                (isFocus
                  ? "border-primary bg-primary/10 ring-2 " + ACCENT_CLASSES[accent].ring
                  : "border-border/60 bg-background/60 " + accentSoft(accent))
              }
            >
              <span className={"h-1.5 w-1.5 shrink-0 rounded-full " + accentDot(accent)} />
              {item}
            </div>
          );
        })}
      </div>
    </div>
  );
}
