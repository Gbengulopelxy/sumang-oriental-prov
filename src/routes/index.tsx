import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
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
import { SlidingBanner } from "@/components/sliding-banner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sumang Oriental Store - Asian & African Food Shop in Rhyl" },
      {
        name: "description",
        content:
          "Family-run Asian and African food shop on Wellington Road, Rhyl. Nigerian, Ghanaian, Filipino, Thai, Indian, Korean, Chinese and more - order by WhatsApp, phone or our contact form.",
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
    links: [
      // Preload the hero slideshow photos so they begin downloading the
      // instant the home page opens, before CSS/JS finish parsing.
      {
        rel: "preload",
        as: "image",
        href: "https://vibe.filesafe.space/1792247333609381621/attachments/696cc062-3896-421d-9fd5-8e718a5cbc38.png",
        fetchPriority: "high",
      },
      {
        rel: "preload",
        as: "image",
        href: "https://vibe.filesafe.space/1792247333609381621/attachments/c7b40e6b-bc4f-4363-b93b-c9ec19e0704a.png",
        fetchPriority: "high",
      },
      {
        rel: "preload",
        as: "image",
        href: "https://vibe.filesafe.space/1792247333609381621/attachments/5e98311d-2a12-4ae9-b9d7-860bf7eff7a9.png",
        fetchPriority: "high",
      },
      {
        rel: "preload",
        as: "image",
        href: "https://vibe.filesafe.space/1792247333609381621/attachments/8fcb7872-0377-4999-8831-d3ab3894e28d.png",
        fetchPriority: "high",
      },
    ],
  }),
  component: Index,
});

function accentDot(accent: Accent) {
  return ACCENT_CLASSES[accent].dot;
}

const HERO_IMAGES = [
  {
    url: "https://vibe.filesafe.space/1792247333609381621/attachments/696cc062-3896-421d-9fd5-8e718a5cbc38.png",
    alt: "Aisles and shelves of authentic Asian sauces, pastes and condiments at Sumang Oriental Store",
    label: "Asian Sauces & Condiments",
  },
  {
    url: "https://vibe.filesafe.space/1792247333609381621/attachments/c7b40e6b-bc4f-4363-b93b-c9ec19e0704a.png",
    alt: "Well-stocked snack shelves, crackers, and pantry goods at Sumang Oriental Store",
    label: "Snacks & Treats",
  },
  {
    url: "https://vibe.filesafe.space/1792247333609381621/attachments/5e98311d-2a12-4ae9-b9d7-860bf7eff7a9.png",
    alt: "Noodles, crackers, canned items and pantry essentials at Sumang Oriental Store",
    label: "Noodles & Grains",
  },
  {
    url: "https://vibe.filesafe.space/1792247333609381621/attachments/8fcb7872-0377-4999-8831-d3ab3894e28d.png",
    alt: "East End spices, dried fish, seasonings and frozen foods at Sumang Oriental Store",
    label: "Spices & Frozen Goods",
  },
] as const;

function Index() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Shared easing for the load + scroll slide animations.
  const slideEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <div>
      {/* Hero Section with dimmed authentic shop slideshow */}
      <section
        className="relative overflow-hidden bg-coffee min-h-[620px] sm:min-h-[680px] lg:min-h-[720px] flex items-center"
        aria-label="Welcome to Sumang Oriental Store"
      >
        {/* Slideshow background - dimmed a bit so background image shows fully while text is crisp */}
        <div className="absolute inset-0 z-0">
          {HERO_IMAGES.map((img, idx) => {
            const isActive = idx === currentSlide;
            return (
              <div
                key={img.url}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  className="h-full w-full object-cover object-center sm:object-[center_35%]"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            );
          })}

          {/* Dimming scrim overlay */}
          <div className="absolute inset-0 z-20 pointer-events-none bg-black/45 md:bg-black/40" />
          <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-black/60 via-black/35 to-black/20" />
        </div>

        {/* Static content overlay - hero text slides in on load (static over the fading slideshow) */}
        <div className="relative z-30 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20 lg:px-8">
          <div className="max-w-2xl text-white">
            <motion.span
              initial={{ opacity: 0, x: -48 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: slideEase, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md drop-shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {STORE.address.town} · {STORE.address.region}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: slideEase, delay: 0.18 }}
              className="mt-4 text-3xl font-semibold leading-tight text-white drop-shadow-md sm:text-4xl lg:text-5xl"
            >
              Good food from two worlds - Asian &amp; African.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: slideEase, delay: 0.32 }}
              className="mt-4 text-base text-white/90 drop-shadow-sm sm:text-lg leading-relaxed"
            >
              Sumang Oriental Store is a family-run shop on Wellington Road, Rhyl, bringing together
              the flavours of Asia and Africa - from Nigerian staples to Thai curries, Korean pantry
              and Filipino favourites. Tell us what you're after, and we'll get it ready.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: slideEase, delay: 0.46 }}
              className="mt-6 flex flex-wrap gap-2.5 sm:gap-3"
            >
              <a
                href={whatsappLink("Hello Sumang, I'd like to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-anim inline-flex items-center gap-2 rounded-md bg-leaf px-4 py-2.5 sm:px-5 sm:py-3 text-sm font-semibold text-leaf-foreground shadow-md hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" /> Order on WhatsApp
              </a>
              <a
                href={`tel:${STORE.phoneTel}`}
                className="btn-anim inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/95 px-4 py-2.5 sm:px-5 sm:py-3 text-sm font-semibold text-foreground shadow-md backdrop-blur-sm hover:bg-white"
              >
                <Phone className="h-4 w-4" /> {STORE.phoneDisplay}
              </a>
              <Link
                to="/contact"
                className="btn-anim inline-flex items-center gap-2 rounded-md border border-white/40 bg-black/35 px-4 py-2.5 sm:px-5 sm:py-3 text-sm font-semibold text-white shadow-md backdrop-blur-md hover:bg-black/50"
              >
                Contact form <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: slideEase, delay: 0.6 }}
              className="mt-6 max-w-xl"
            >
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/90 drop-shadow-sm">
                Search our shelves
              </p>
              <div className="rounded-xl border border-white/30 bg-white/95 p-1 shadow-lg backdrop-blur-md text-foreground">
                <ProductSearch />
              </div>
              <p className="mt-2 text-xs text-white/80 drop-shadow-sm">
                Type a product - egusi, gochujang, basmati - and tap a result to jump straight to
                it.
              </p>
            </motion.div>

            {/* Slideshow Controls & Thumbnail indicators */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: slideEase, delay: 0.74 }}
              className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between gap-3 flex-wrap"
            >
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/40 px-3 py-1 text-xs font-medium text-white hover:bg-black/60 shadow-sm backdrop-blur-md"
                >
                  {isPaused ? (
                    <Play className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Pause className="h-3 w-3 text-emerald-400" />
                  )}
                  <span>{isPaused ? "Play" : "Pause"}</span>
                </button>
                <span className="text-xs text-white/85 drop-shadow-sm hidden sm:inline">
                  {HERO_IMAGES[currentSlide]?.label ?? "Shop photo"} ({currentSlide + 1}/
                  {HERO_IMAGES.length})
                </span>
              </div>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Shop photos">
                {HERO_IMAGES.map((img, idx) => (
                  <button
                    key={img.url}
                    type="button"
                    role="tab"
                    aria-selected={idx === currentSlide}
                    aria-label={`View photo ${idx + 1}: ${img.label}`}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentSlide
                        ? "w-6 bg-emerald-400"
                        : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sliding marquee banner */}
      <SlidingBanner />

      {/* Highlights - slide in on scroll */}
      <motion.section
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: slideEase }}
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
      >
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
      </motion.section>

      {/* Category explorer - revamp */}
      <CategoryExplorer />

      {/* CTA band - slide in on scroll */}
      <motion.section
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: slideEase }}
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
      >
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
              className="btn-anim inline-flex items-center gap-2 rounded-md bg-card px-5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <Link
              to="/contact"
              className="btn-anim inline-flex items-center gap-2 rounded-md border border-primary-foreground/40 px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10"
            >
              Use the contact form
            </Link>
          </div>
        </div>
      </motion.section>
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

  const slideEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <motion.section
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: slideEase }}
      className="bg-secondary/40"
    >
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
                className="btn-anim inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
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
    </motion.section>
  );
}
