import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { CATEGORIES, whatsappLink } from "@/lib/store";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Sumang Oriental Store" },
      {
        name: "description",
        content:
          "Browse our African and Asian food categories — African specialities, Asian pantry staples, spices, grains, sauces, drinks and teas. Order by WhatsApp or contact form.",
      },
      { property: "og:title", content: "Products — Sumang Oriental Store" },
      {
        property: "og:description",
        content:
          "Browse our African and Asian food categories and order by WhatsApp, phone or our contact form.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-terracotta">Our range</p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl">
          African &amp; Asian food categories
        </h1>
        <p className="mt-4 text-muted-foreground">
          Here's a taste of what we stock at Sumang Oriental Store. This is an overview, not a full
          inventory — what's on the shelves changes regularly. If you're after something specific,
          just ask and we'll do our best to get it in for you.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => (
          <article
            key={c.slug}
            className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 text-card-foreground shadow-sm"
          >
            <span
              className={
                "inline-flex w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold " +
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
            <ul className="mt-4 space-y-1.5">
              {c.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-foreground/90">
                  <span
                    className={
                      "h-1.5 w-1.5 rounded-full " +
                      (c.accent === "terracotta"
                        ? "bg-terracotta"
                        : c.accent === "amber"
                          ? "bg-amber"
                          : "bg-leaf")
                    }
                  />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(`Hello Sumang, I'd like to ask about ${c.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-terracotta hover:underline"
            >
              <MessageCircle className="h-4 w-4" /> Ask about these
            </a>
          </article>
        ))}
      </div>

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
