import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { STORE, whatsappLink } from "@/lib/store";
import { fastImage } from "@/lib/images";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/20 bg-primary/95 text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              to="/"
              className="inline-block rounded-lg bg-white/95 p-2 shadow-sm transition-opacity hover:opacity-95"
            >
              <img
                src={fastImage(STORE.logoUrl)}
                alt="Sumang Oriental Store"
                className="h-10 w-auto object-contain"
                loading="lazy"
              />
            </Link>
            <p className="mt-3 max-w-sm text-sm text-primary-foreground/80">
              A family-run African and Asian food shop on Wellington Road, Rhyl. Spices, grains,
              sauces and everyday favourites - order by WhatsApp, phone or our contact form.
            </p>
            <a
              href={whatsappLink("Hello Sumang, I'd like to ask about your products.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-anim mt-4 inline-flex items-center gap-2 rounded-md bg-card px-3.5 py-2 text-sm font-semibold text-primary shadow-sm hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-foreground/90">
              Visit the shop
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/85">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a
                  href={STORE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-foreground"
                >
                  {STORE.address.full}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={`tel:${STORE.phoneTel}`} className="hover:text-primary-foreground">
                  {STORE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${STORE.email}`} className="hover:text-primary-foreground">
                  {STORE.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-cream/80">Explore</h3>
            <ul className="mt-4 space-y-2 text-sm text-cream/75">
              <li>
                <Link to="/" className="hover:text-cream">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-cream">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cream">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cream">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-cream">
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-6 text-xs text-cream/60">
          © {year} {STORE.name}. {STORE.address.full}.
        </div>
      </div>
    </footer>
  );
}
