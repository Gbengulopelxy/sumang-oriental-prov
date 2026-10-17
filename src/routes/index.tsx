import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Truck, MessageCircle, Phone } from "lucide-react";
import { STORE, CATEGORIES, whatsappLink } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sumang Oriental Store — African & Asian Food Shop in Rhyl" },
      {
        name: "description",
        content:
          "Family-run African and Asian food shop on Wellington Road, Rhyl. Spices, grains, sauces and everyday favourites — order by WhatsApp, phone or our contact form.",
      },
      {
        property: "og:title",
        content: "Sumang Oriental Store — African & Asian Food Shop in Rhyl",
      },
      {
        property: "og:description",
        content:
          "Family-run African and Asian food shop on Wellington Road, Rhyl. Order by WhatsApp, phone or our contact form.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const heroImg =
    "https://vibe.filesafe.space/1792247333609381621/assets/c1d1b2e8-1fe2-43c1-bc75-514a91d76ec0.png";

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Shelves of African and Asian groceries inside Sumang Oriental Store"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee/80 via-coffee/55 to-coffee/10" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28 lg:px-8">
          <div className="max-w-xl text-cream">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/10 px-3 py-1 text-xs font-medium uppercase tracking-wide backdrop-blur">
              {STORE.address.town} · {STORE.address.region}
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Spices, grains &amp; good things from two worlds.
            </h1>
            <p className="mt-5 text-lg text-cream/85">
              Sumang Oriental Store is a family-run African and Asian food shop on Wellington Road,
              Rhyl. Tell us what you're after — we'll get it ready.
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
              body: "Message us on WhatsApp, call the shop or use our contact form — whatever's easiest.",
            },
            {
              icon: Truck,
              title: "Local delivery",
              body: "Around Rhyl and nearby — ask about delivery with your order and we'll sort it out.",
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
              <f.icon className="h-6 w-6 text-terracotta" />
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category preview */}
      <section className="bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-terracotta">
                What's on the shelves
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-foreground">
                African &amp; Asian food, sorted
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-terracotta hover:underline"
            >
              See all categories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.slice(0, 6).map((c) => (
              <Link
                key={c.slug}
                to="/products"
                className="group rounded-xl border border-border/70 bg-card p-6 transition-shadow hover:shadow-md"
              >
                <span
                  className={
                    "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold " +
                    (c.accent === "terracotta"
                      ? "bg-terracotta/15 text-terracotta"
                      : c.accent === "amber"
                        ? "bg-amber/20 text-amber-foreground"
                        : "bg-leaf/15 text-leaf")
                  }
                >
                  {c.name}
                </span>
                <p className="mt-4 text-sm text-muted-foreground">{c.blurb}</p>
                <p className="mt-4 text-xs text-muted-foreground">{c.items.length} example items</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-terracotta">
                  Browse{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-terracotta px-6 py-10 text-center text-terracotta-foreground sm:px-12">
          <h2 className="text-2xl font-semibold sm:text-3xl">Can't see what you need?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-terracotta-foreground/85">
            Tell {STORE.ownerName} what you're looking for — we stock more than we list and can
            order in most things.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink("Hello Sumang, do you stock...")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-cream px-5 py-2.5 text-sm font-semibold text-terracotta transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-cream/50 px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
            >
              Use the contact form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
