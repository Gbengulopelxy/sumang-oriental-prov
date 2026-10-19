import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, MessageCircle, Truck, Store } from "lucide-react";
import { STORE, whatsappLink } from "@/lib/store";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About - Sumang Oriental Store" },
      {
        name: "description",
        content:
          "Meet Sumang - the family behind Sumang Oriental Store, a small African and Asian food shop on Wellington Road, Rhyl.",
      },
      { property: "og:title", content: "About - Sumang Oriental Store" },
      {
        property: "og:description",
        content:
          "Meet Sumang - the family behind Sumang Oriental Store, a small African and Asian food shop on Wellington Road, Rhyl.",
      },
      {
        property: "og:image",
        content:
          "https://vibe.filesafe.space/1792247333609381621/attachments/a3a36785-a229-41b9-8bff-ab4c2a1520dc.png",
      },
      {
        name: "twitter:image",
        content:
          "https://vibe.filesafe.space/1792247333609381621/attachments/a3a36785-a229-41b9-8bff-ab4c2a1520dc.png",
      },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        href: "https://vibe.filesafe.space/1792247333609381621/attachments/a3a36785-a229-41b9-8bff-ab4c2a1520dc.png",
        fetchPriority: "high",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const portrait =
    "https://vibe.filesafe.space/1792247333609381621/attachments/a3a36785-a229-41b9-8bff-ab4c2a1520dc.png";

  return (
    <div>
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:px-8 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Our story</p>
            <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
              A family shop bringing two food worlds to Rhyl.
            </h1>
            <p className="mt-5 text-muted-foreground">
              Sumang Oriental Store is a small, family-run African and Asian food shop on Wellington
              Road. {STORE.ownerName} started the shop to bring the ingredients he grew up with
              closer to home - the spices, grains, sauces and everyday favourites that can be hard
              to find on the high street.
            </p>
            <p className="mt-4 text-muted-foreground">
              Whether you're cooking a familiar recipe or trying something new, we're happy to help
              you find what you need, suggest alternatives, and order in what we don't have on the
              shelf.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink("Hello Sumang, I'd like to ask about your shop.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-anim inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <MessageCircle className="h-4 w-4" /> Say hello
              </a>
              <a
                href={`tel:${STORE.phoneTel}`}
                className="btn-anim inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground hover:bg-accent"
              >
                <Phone className="h-4 w-4" /> {STORE.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-border/60 bg-muted">
            <img
              src={portrait}
              alt={`Sumang, owner of ${STORE.name}`}
              className="aspect-[4/5] sm:aspect-square lg:aspect-[4/5] h-full w-full object-cover object-top"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-foreground">What we're about</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Store,
              title: "Family-run",
              body: "You'll deal with the people who own the shop - personal service and honest advice.",
            },
            {
              icon: Truck,
              title: "Local & handy",
              body: "On Wellington Road in Rhyl, with pickup and local delivery when you ask.",
            },
            {
              icon: MapPin,
              title: "Two worlds of food",
              body: "African and Asian staples under one roof, plus the bits in between.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-border/70 bg-card p-6 shadow-sm">
              <f.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border/70 bg-secondary/40 p-8 sm:p-10">
          <h2 className="text-xl font-semibold text-foreground">Visit the shop</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Address
              </p>
              <a
                href={STORE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm font-medium text-foreground hover:text-terracotta"
              >
                {STORE.address.full}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Phone
              </p>
              <a
                href={`tel:${STORE.phoneTel}`}
                className="mt-2 block text-sm font-medium text-foreground hover:text-terracotta"
              >
                {STORE.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Note
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{STORE.hoursNote}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
