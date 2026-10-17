import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ChevronRight, MessageCircle } from "lucide-react";
import { FOOD_SECTIONS, ACCENT_CLASSES, totalItems, whatsappLink, type Accent } from "@/lib/store";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Sumang Oriental Store" },
      {
        name: "description",
        content:
          "Browse Asian and African food by country — Nigerian, Ghanaian, Kenyan, Cameroonian, Filipino, Indian, Korean and Chinese — plus spices and seasonings. Order by WhatsApp or contact form.",
      },
      { property: "og:title", content: "Products — Sumang Oriental Store" },
      {
        property: "og:description",
        content:
          "Browse Asian and African food by country, plus spices and seasonings. Order by WhatsApp, phone or our contact form.",
      },
    ],
  }),
  component: ProductsPage,
});

function accentDot(accent: Accent) {
  const a = ACCENT_CLASSES[accent];
  return a.dot;
}
function accentBadge(accent: Accent) {
  return ACCENT_CLASSES[accent].badge;
}
function accentSoft(accent: Accent) {
  return ACCENT_CLASSES[accent].soft;
}

function ProductsPage() {
  const [sectionSlug, setSectionSlug] = useState<string | null>(null);
  const [countrySlug, setCountrySlug] = useState<string | null>(null);

  const section = FOOD_SECTIONS.find((s) => s.slug === sectionSlug) ?? null;
  const country = section?.countries?.find((c) => c.slug === countrySlug) ?? null;

  const reset = () => {
    setSectionSlug(null);
    setCountrySlug(null);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Heading + breadcrumb */}
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-terracotta">Our range</p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl">
          Asian &amp; African food, by country
        </h1>
        <p className="mt-4 text-muted-foreground">
          Start with a food section, then tap a country to see its catalogue. This is an overview,
          not a full inventory — what's on the shelves changes regularly. After something specific?
          Just ask and we'll do our best to get it in for you.
        </p>
      </div>

      {/* Breadcrumb */}
      <nav className="mt-8 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button
          type="button"
          onClick={reset}
          className={
            "rounded-md px-2 py-1 transition-colors " +
            (sectionSlug === null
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
              onClick={() => setCountrySlug(null)}
              className={
                "rounded-md px-2 py-1 transition-colors " +
                (countrySlug === null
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
            <span className="rounded-md px-2 py-1 font-semibold text-foreground">
              {country.name}
            </span>
          </>
        )}
      </nav>

      {/* Root view — pick a food section */}
      {!section && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FOOD_SECTIONS.map((s) => {
            const a = ACCENT_CLASSES[s.accent];
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() => setSectionSlug(s.slug)}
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

                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-terracotta">
                    Browse{" "}
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Section view — country grid (for African / Asian food) */}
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
                onClick={() => setCountrySlug(c.slug)}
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
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-terracotta">
                  View catalogue{" "}
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Country catalogue (or flat catalogue for spices) */}
      {section && ((section.countries && country) || !section.countries) && (
        <div className="mt-8">
          <Catalogue
            accent={section.accent}
            title={country ? `${country.flag}  ${country.name} food` : section.name}
            blurb={country ? country.blurb : section.blurb}
            items={country ? country.items : (section.items ?? [])}
            whatsappLabel={country ? `${country.name} food` : section.name}
            onBack={() => (country ? setCountrySlug(null) : reset())}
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
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <MessageCircle className="h-4 w-4" /> Message us on WhatsApp
        </a>
      </div>
    </div>
  );
}

function Catalogue({
  accent,
  title,
  blurb,
  items,
  whatsappLabel,
  onBack,
}: {
  accent: Accent;
  title: string;
  blurb: string;
  items: string[];
  whatsappLabel: string;
  onBack: () => void;
}) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">{blurb}</p>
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
        {items.map((item) => (
          <div
            key={item}
            className={
              "flex items-center gap-2.5 rounded-lg border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm text-foreground/90 " +
              accentSoft(accent)
            }
          >
            <span className={"h-1.5 w-1.5 shrink-0 rounded-full " + accentDot(accent)} />
            {item}
          </div>
        ))}
      </div>

      <a
        href={whatsappLink(`Hello Sumang, I'd like to ask about ${whatsappLabel}.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <MessageCircle className="h-4 w-4" /> Ask about {whatsappLabel} on WhatsApp
      </a>
    </div>
  );
}
