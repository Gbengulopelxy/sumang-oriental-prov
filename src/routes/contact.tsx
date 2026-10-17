import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { MessageCircle, Phone, Mail, MapPin, Send } from "lucide-react";
import { STORE, whatsappLink } from "@/lib/store";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact - Sumang Oriental Store" },
      {
        name: "description",
        content:
          "Get in touch with Sumang Oriental Store in Rhyl. Send us a message, chat on WhatsApp, or call 07725 837575 to place an order or ask about our products.",
      },
      { property: "og:title", content: "Contact - Sumang Oriental Store" },
      {
        property: "og:description",
        content:
          "Send a message, chat on WhatsApp or call 07725 837575 to place an order or ask about our products.",
      },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().min(2, "Please enter your name").max(80),
  phone: z.string().min(7, "Please enter a phone number we can reach you on").max(40),
  email: z.string().email("Please enter a valid email").max(120).optional().or(z.literal("")),
  area: z.string().max(80).optional().or(z.literal("")),
  message: z.string().min(5, "Please tell us what you're after").max(1000),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please tick the box so we can reply to you." }),
  }),
});

type ContactValues = z.infer<typeof schema>;

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      area: "",
      message: "",
      consent: false as unknown as true,
    },
  });

  const onSubmit = (data: ContactValues) => {
    const lines = [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : "",
      data.area ? `Area: ${data.area}` : "",
      "",
      data.message,
    ].filter(Boolean);

    const url = whatsappLink(`Hello Sumang, I'd like to get in touch.%0A%0A${lines.join("%0A")}`);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    toast.success("Opening WhatsApp with your message…", {
      description: "If it doesn't open, call us on " + STORE.phoneDisplay + ".",
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-terracotta">
          Get in touch
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl">
          Let's get your order sorted
        </h1>
        <p className="mt-4 text-muted-foreground">
          Tell us what you need and we'll get back to you. Prefer to skip the form? Message us on
          WhatsApp or call the shop directly.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.85fr]">
        {/* Contact form */}
        <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-semibold text-foreground">Send us a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            This opens WhatsApp with your details filled in - just hit send there.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" error={errors.name?.message}>
                <input
                  {...register("name")}
                  className={inputCls(!!errors.name)}
                  placeholder="Jane Doe"
                  autoComplete="name"
                />
              </Field>
              <Field label="Phone number" error={errors.phone?.message}>
                <input
                  {...register("phone")}
                  className={inputCls(!!errors.phone)}
                  placeholder="07..."
                  inputMode="tel"
                  autoComplete="tel"
                />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Email (optional)" error={errors.email?.message}>
                <input
                  {...register("email")}
                  className={inputCls(!!errors.email)}
                  placeholder="you@email.com"
                  autoComplete="email"
                />
              </Field>
              <Field label="Town / area (optional)" error={errors.area?.message}>
                <input
                  {...register("area")}
                  className={inputCls(!!errors.area)}
                  placeholder="Rhyl"
                />
              </Field>
            </div>

            <Field label="What are you after?" error={errors.message?.message}>
              <textarea
                {...register("message")}
                rows={4}
                className={inputCls(!!errors.message) + " resize-y"}
                placeholder="e.g. Do you stock palm oil and egusi? Can you deliver to…?"
              />
            </Field>

            <label className="flex items-start gap-3 text-sm text-muted-foreground">
              <input
                type="checkbox"
                {...register("consent")}
                className="mt-0.5 h-4 w-4 rounded border-input accent-terracotta"
              />
              <span>
                I'm happy for Sumang Oriental Store to use these details to reply to my enquiry or
                arrange my order. (See our{" "}
                <a href="/privacy" className="text-terracotta underline">
                  privacy policy
                </a>
                .)
              </span>
            </label>
            {errors.consent && <p className="text-sm text-destructive">{errors.consent.message}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4" /> Send via WhatsApp
            </button>

            {submitted && (
              <p className="rounded-md bg-leaf/10 px-3 py-2 text-sm text-leaf">
                Thanks - WhatsApp should be opening with your message. If nothing happened, call us
                on {STORE.phoneDisplay}.
              </p>
            )}
          </form>
        </div>

        {/* Direct contact */}
        <div className="space-y-4">
          <a
            href={whatsappLink("Hello Sumang, I'd like to ask about your products.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-xl border border-leaf/40 bg-leaf/10 p-5 transition-colors hover:bg-leaf/20"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf text-leaf-foreground">
              <MessageCircle className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-leaf">Chat on WhatsApp</span>
              <span className="block text-sm text-foreground/80">
                Quick replies during opening hours
              </span>
            </span>
          </a>

          <a
            href={`tel:${STORE.phoneTel}`}
            className="flex items-center gap-4 rounded-xl border border-border/70 bg-card p-5 transition-colors hover:bg-accent"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Phone className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-foreground">Call the shop</span>
              <span className="block text-sm text-muted-foreground">{STORE.phoneDisplay}</span>
            </span>
          </a>

          <a
            href={`mailto:${STORE.email}`}
            className="flex items-center gap-4 rounded-xl border border-border/70 bg-card p-5 transition-colors hover:bg-accent"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber text-amber-foreground">
              <Mail className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-foreground">Email us</span>
              <span className="block text-sm text-muted-foreground break-all">{STORE.email}</span>
            </span>
          </a>

          <div className="rounded-xl border border-border/70 bg-secondary/40 p-5">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-terracotta" />
              <p className="text-sm font-semibold text-foreground">Visit us</p>
            </div>
            <a
              href={STORE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-sm text-muted-foreground hover:text-terracotta"
            >
              {STORE.address.full}
            </a>
            <p className="mt-3 text-xs text-muted-foreground">{STORE.hoursNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function inputCls(hasError: boolean) {
  return (
    "w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 focus:ring-offset-background " +
    (hasError ? "border-destructive" : "border-input")
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-destructive">{error}</span>}
    </label>
  );
}
