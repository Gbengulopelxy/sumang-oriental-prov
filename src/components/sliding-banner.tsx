/**
 * Sliding marquee banner - a thin scrolling strip of shop highlights.
 * Pure CSS marquee (duplicated content for a seamless -50% loop),
 * pauses on hover, and stops entirely under prefers-reduced-motion.
 */
const PHRASES: string[] = [
  "Family-run on Wellington Road, Rhyl",
  "Order on WhatsApp - 07725 837575",
  "African & Asian food under one roof",
  "Nigerian · Ghanaian · Kenyan · Cameroonian · Filipino · Thai · Indian · Korean · Chinese",
  "Local delivery around Rhyl - just ask",
  "Spices, sauces, noodles & store-cupboard favourites",
];

export function SlidingBanner() {
  // Duplicate the list so the -50% translate loops seamlessly.
  const row = [...PHRASES, ...PHRASES];

  return (
    <div
      className="marquee-pause overflow-hidden border-y border-primary-foreground/15 bg-primary text-primary-foreground"
      aria-hidden="true"
      aria-label="Shop highlights"
    >
      <div className="marquee-track py-2.5">
        {row.map((p, i) => (
          <span
            key={i}
            className="mx-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground/70" />
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}
