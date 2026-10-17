import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { STORE, whatsappLink } from "@/lib/store";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-coffee text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">
              Sumang Oriental Store
            </p>
            <p className="mt-3 max-w-sm text-sm text-cream/70">
              A family-run African and Asian food shop on Wellington Road, Rhyl. Spices, grains,
              sauces and everyday favourites — order by WhatsApp, phone or our contact form.
            </p>
            <a
              href={whatsappLink("Hello Sumang, I'd like to ask about your products.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-leaf px-3 py-2 text-sm font-medium text-leaf-foreground transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-cream/80">
              Visit the shop
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                <a
                  href={STORE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream"
                >
                  {STORE.address.full}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                <a href={`tel:${STORE.phoneTel}`} className="hover:text-cream">
                  {STORE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                <a href={`mailto:${STORE.email}`} className="hover:text-cream">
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
