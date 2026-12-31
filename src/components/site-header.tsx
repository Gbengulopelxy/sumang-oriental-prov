import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import { STORE, whatsappLink } from "@/lib/store";
import { fastImage } from "@/lib/images";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/65">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
          onClick={() => setOpen(false)}
        >
          <img
            src={fastImage(STORE.logoUrl)}
            alt="Sumang Oriental Store"
            className="h-10 w-auto max-w-[150px] object-contain sm:h-11 sm:max-w-[180px]"
            loading="eager"
            fetchPriority="high"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={whatsappLink("Hello Sumang, I'd like to ask about your products.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-anim inline-flex items-center gap-2 rounded-md border border-leaf/40 bg-leaf/10 px-3 py-2 text-sm font-medium text-leaf hover:bg-leaf/20"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <a
            href={`tel:${STORE.phoneTel}`}
            className="btn-anim inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            <Phone className="h-4 w-4" /> Call
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/70 bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors " +
                  (location.pathname === item.to
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground")
                }
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <a
                href={whatsappLink("Hello Sumang, I'd like to ask about your products.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-anim inline-flex items-center justify-center gap-2 rounded-md border border-leaf/40 bg-leaf/10 px-3 py-2 text-sm font-medium text-leaf"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={`tel:${STORE.phoneTel}`}
                className="btn-anim inline-flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
              >
                <Phone className="h-4 w-4" /> {STORE.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
