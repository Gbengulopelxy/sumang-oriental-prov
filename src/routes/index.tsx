import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  MapPin,
  Truck,
  MessageCircle,
  Phone,
  ChevronRight,
  ArrowLeft,
  Pause,
  Play,
} from "lucide-react";
import { STORE, FOOD_SECTIONS, ACCENT_CLASSES, whatsappLink, type Accent } from "@/lib/store";
import { ProductSearch } from "@/components/product-search";

const HERO_IMAGES = [
  {
    url: "https://vibe.filesafe.space/1792247333609381621/attachments/3f08ae7b-a0da-4658-97b9-ee03d343dd38.png",
    alt: "Shelves stocked with snacks and noodles inside Sumang Oriental Store, Rhyl",
  },
  {
    url: "https://vibe.filesafe.space/1792247333609381621/attachments/4b78c53e-d532-4c2d-9207-5d9fa23d7ae8.png",
    alt: "Aisles of Filipino noodles, crackers, and grocery staples at Sumang Oriental Store",
  },
  {
    url: "https://vibe.filesafe.space/1792247333609381621/attachments/e9523aca-666a-492b-9ce8-6a1b7455c805.png",
    alt: "Freezers and authentic spices and seasonings at Sumang Oriental Store",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sumang Oriental Store - Asian & African Food Shop in Rhyl" },
      {
        name: "description",
        content:
          "Family-run Asian and African food shop on Wellington Road, Rhyl. Nigerian, Ghanaian, Filipino, Indian, Korean and more - order by WhatsApp, phone or our contact form.",
      },
      {
        property: "og:title",
        content: "Sumang Oriental Store - Asian & African Food Shop in Rhyl",
      },
      {
        property: "og:description",
        content:
          "Family-run Asian and African food shop on Wellington Road, Rhyl. Order by WhatsApp, phone or our contact form.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function accentDot(accent: Accent) {
  return ACCENT_CLASSES[accent].dot;
}

function Index() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const paused = isPaused || isHovered;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div>
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-coffee"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute inset-0">
          {HERO_IMAGES.map((img, idx) => {
            const isActive = idx === currentSlide;
            return (
              <img
                key={img.url}
                src={img.url}
                alt={img.alt}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
                width={1024}
                height={1365}
                fetchPriority={idx === 0 ? "high" : "low"}
                decoding="async"
              />
            );
          })}
          {/* Readability scrim over the changing images */}
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-coffee/90 via-coffee/70 to-coffee/40" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28 lg:px-8">
          {/* Static text panel: stays fixed and readable while the background slideshow cross-fades */}
          <div className="max-w-xl rounded-2xl border border-cream/15 bg-coffee/55 p-6 text-cream backdrop-blur-md sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/10 px-3 py-1 text-xs font-medium uppercase tracking-wide backdrop-blur">
              {STORE.address.town} · {STORE.address.region}
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Good food from two worlds - Asian &amp; African.
            </h1>
            <p className="mt-5 text-lg text-cream/85">
              Sumang Oriental Store is a family-run shop on Wellington Road, Rhyl, bringing together
              the flavours of Asia and Africa - from Nigerian staples to Korean pantry and Filipino
              favourites. Tell us what you're after, and we'll get it ready.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink("Hello Sumang, I'd like to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-leaf px-5 py-3 text-sm font-semibold text-leaf-foreground transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" /> Order on WhatsApp
              </a>
              <a
                href={`tel:${STORE.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-md bg-cream px-5 py-3 text-sm font-semibold text-coffee transition-opacity hover:opacity-90"
              >
                <Phone className="h-4 w-4" /> {STORE.phoneDisplay}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-cream/40 px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
              >
                Contact form <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 max-w-2xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cream/70">
                Search our shelves
              </p>
              <ProductSearch />
              <p className="mt-2 text-xs text-cream/55">
                Type a product - egusi, gochujang, basmati - and tap a result to jump straight to
                it.
              </p>
            </div>

            {/* Slideshow controls: thumbnail previews + pause/play */}
            <div
              className="mt-6 flex flex-wrap items-center gap-3"
              aria-label="Hero background slideshow controls"
            >
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                aria-pressed={isPaused}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/30 bg-cream/10 text-cream backdrop-blur transition-colors hover:bg-cream/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>

              <div className="flex items-center gap-2">
                {HERO_IMAGES.map((img, i) => {
                  const isActive = i === currentSlide;
                  return (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setCurrentSlide(i)}
                      aria-label={`Show shop photo ${i + 1}`}
                      aria-pressed={isActive}
                      className={`relative h-12 w-16 overflow-hidden rounded-md border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf ${
                        isActive
                          ? "border-leaf ring-2 ring-leaf/40"
                          : "border-cream/20 opacity-60 hover:opacity-100 hover:border-cream/50"
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.alt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              title: "Order your way",
              body: "Message us on WhatsApp, call the shop or use our contact form - whatever's easiest.",
            },
            {
              icon: Truck,
              title: "Local delivery",
              body: "Around Rhyl and nearby - ask about delivery with your order and we'll sort it out.",
            },
            {
              icon: MapPin,
              title: "On Wellington Road",
              body: `Find us at ${STORE.address.full}. Pop in or order ahead for pickup.`,
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-border/70 bg-card p-6 text-card-foreground shadow-sm"
            >
              <f.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category explorer - revamp */}
      <CategoryExplorer />

      {/* CTA band */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-primary px-6 py-10 text-center text-primary-foreground sm:px-12 shadow-sm">
          <h2 className="text-2xl font-semibold sm:text-3xl">Can't see what you need?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/85">
            Tell {STORE.ownerName} what you're looking for - we stock more than we list and can
            order in most things.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink("Hello Sumang, do you stock...")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-card px-5 py-2.5 text-sm font-semibold text-primary shadow-sm transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/40 px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Use the contact form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Interactive section → country → catalogue explorer for the homepage. */
function CategoryExplorer() {
  const [sectionSlug, setSectionSlug] = useState<string | null>(null);
  const [countrySlug, setCountrySlug] = useState<string | null>(null);

  const section = FOOD_SECTIONS.find((s) => s.slug === sectionSlug) ?? null;
  const country = section?.countries?.find((c) => c.slug === countrySlug) ?? null;

  const reset = () => {
    setSectionSlug(null);
    setCountrySlug(null);
  };

  const titleFor = (s: { name: string; tagline: string }) => (
    <p className="text-sm font-semibold uppercase tracking-wide text-primary">{s.name}</p>
  );

  return (
    <section className="bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              What's on the shelves
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-foreground">
              Asian &amp; African food, sorted
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            See all food <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Root - pick a food section */}
        {!section && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FOOD_SECTIONS.map((s) => {
              const a = ACCENT_CLASSES[s.accent];
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => setSectionSlug(s.slug)}
                  className={
                    "group relative overflow-hidden rounded-xl border border-border/70 bg-card p-6 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 " +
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
                    {titleFor(s)}
                    <p className="mt-3 text-sm font-medium text-foreground">{s.tagline}</p>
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

        {/* Section - country grid */}
        {section && section.countries && !country && (
          <div className="mt-10">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-foreground">{section.name}</h3>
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
                    "group flex flex-col rounded-xl border border-border/70 bg-card p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 " +
                    ACCENT_CLASSES[section.accent].ring
                  }
                >
                  <span className="text-4xl leading-none" aria-hidden="true">
                    {c.flag}
                  </span>
                  <span className="mt-3 text-base font-semibold text-foreground">{c.name}</span>
                  <p className="mt-1 text-sm text-muted-foreground">{c.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <span className={"h-1.5 w-1.5 rounded-full " + accentDot(section.accent)} />
                    {c.items.length} items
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

        {/* Country catalogue (or flat catalogue for spices) */}
        {section && ((section.countries && country) || !section.countries) && (
          <div className="mt-10">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-foreground">
                  {country ? `${country.flag}  ${country.name} food` : section.name}
                </h3>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                  {country ? country.blurb : section.blurb}
                </p>
              </div>
              <button
                type="button"
                onClick={() => (country ? setCountrySlug(null) : reset())}
                className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            </div>

            {/* Sub-category cards (e.g. Filipino "Cooking noodles", "Jars") */}
            {country?.subCategories && country.subCategories.length > 0 && (
              <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {country.subCategories.map((sc) => (
                  <Link
                    key={sc.slug}
                    to="/products"
                    search={{ section: section.slug, country: country.slug, sub: sc.slug }}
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
                        ? `${sc.groups.length} folder${sc.groups.length === 1 ? "" : "s"}`
                        : `${sc.products?.length ?? 0} product${(sc.products?.length ?? 0) === 1 ? "" : "s"}`}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      {sc.groups ? "Open folder" : "View products"}{" "}
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(country ? country.items : (section.items ?? [])).map((item) => (
                <div
                  key={item}
                  className={
                    "flex items-center gap-2.5 rounded-lg border border-border/60 bg-card px-3.5 py-2.5 text-sm text-foreground/90 " +
                    ACCENT_CLASSES[section.accent].soft
                  }
                >
                  <span
                    className={"h-1.5 w-1.5 shrink-0 rounded-full " + accentDot(section.accent)}
                  />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={whatsappLink(
                  `Hello Sumang, I'd like to ask about ${
                    country ? `${country.name} food` : section.name
                  }.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MessageCircle className="h-4 w-4" /> Ask about these on WhatsApp
              </a>
              <Link
                to="/products"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                See the full range <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
