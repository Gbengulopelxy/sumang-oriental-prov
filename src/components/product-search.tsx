import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronRight, Search, X } from "lucide-react";
import { ACCENT_CLASSES, buildSearchIndex, type SearchEntry } from "@/lib/store";
import { preloadProductImages } from "@/lib/images";

/**
 * Live product search for the home + products pages. Typing matches against the
 * full catalogue; arrow keys move through results, Enter or a click jumps
 * straight to that product's country catalogue on /products (with the item
 * highlighted and scrolled into view).
 */
export function ProductSearch({ className = "" }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const index = useMemo(() => buildSearchIndex(), []);
  const navigate = useNavigate();
  const wrapRef = useRef<HTMLDivElement>(null);

  const results = useMemo<SearchEntry[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const starts = index.filter((e) => e.item.toLowerCase().startsWith(q));
    const includes = index.filter(
      (e) => !e.item.toLowerCase().startsWith(q) && e.item.toLowerCase().includes(q),
    );
    return [...starts, ...includes].slice(0, 8);
  }, [index, query]);

  useEffect(() => {
    setOpen(query.trim().length > 0 && results.length > 0);
  }, [query, results]);

  useEffect(() => setActive(0), [query]);

  // Fetch the suggested products' photos so they're ready when one is chosen.
  useEffect(() => preloadProductImages(results), [results]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const go = (i: number) => {
    const r = results[i];
    if (!r) return;
    navigate({
      to: "/products",
      // The products page scrolls to the chosen item itself; without this the
      // router jumps back to the top straight afterwards.
      resetScroll: false,
      search: {
        section: r.sectionSlug,
        country: r.countrySlug,
        sub: r.subSlug,
        group: r.groupSlug,
        focus: r.itemSlug,
      },
    });
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(active);
    }
  };

  return (
    <div ref={wrapRef} className={"relative " + className}>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-3 shadow-sm focus-within:ring-2 focus-within:ring-ring">
        <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length && setOpen(true)}
          onKeyDown={onKey}
          placeholder="Search products - egusi, gochujang, basmati…"
          className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
          aria-label="Search products"
          aria-expanded={open}
          aria-controls="product-search-results"
          role="combobox"
          aria-autocomplete="list"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
            className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {open && (
        <ul
          id="product-search-results"
          role="listbox"
          className="absolute z-30 mt-2 max-h-80 overflow-auto rounded-xl border border-border bg-background shadow-lg"
        >
          {results.map((r, i) => (
            <li
              key={`${r.sectionSlug}-${r.itemSlug}-${i}`}
              role="option"
              aria-selected={i === active}
            >
              <Link
                to="/products"
                resetScroll={false}
                search={{
                  section: r.sectionSlug,
                  country: r.countrySlug,
                  sub: r.subSlug,
                  group: r.groupSlug,
                  focus: r.itemSlug,
                }}
                onMouseEnter={() => setActive(i)}
                className={
                  "flex items-center gap-3 px-3.5 py-2.5 text-sm transition-colors " +
                  (i === active ? "bg-secondary" : "hover:bg-secondary/60")
                }
              >
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-secondary text-base leading-none"
                  aria-hidden="true"
                >
                  {r.flag ?? (
                    <span className={"h-2.5 w-2.5 rounded-full " + ACCENT_CLASSES[r.accent].dot} />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-foreground">{r.item}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {r.countryName
                      ? `${[r.subName, r.groupName].filter(Boolean).join(" · ") || r.countryName} · ${r.sectionName}`
                      : r.sectionName}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
