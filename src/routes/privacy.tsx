import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";

const PRIVACY_POLICY = [
  { h: "Who we are", id: "who-we-are", p0: true },
  { h: "What information we collect", id: "what-information-we-collect" },
  { h: "How we use your information", id: "how-we-use-your-information" },
  { h: "Our legal reason for using your information", id: "legal-reason" },
  { h: "Who we share your information with", id: "who-we-share" },
  { h: "How long we keep your information", id: "how-long" },
  { h: "Keeping your information safe", id: "keeping-safe" },
  { h: "Your rights", id: "your-rights" },
  { h: "Cookies", id: "cookies" },
  { h: "Links to other websites", id: "links" },
  { h: "Making a complaint", id: "complaint" },
  { h: "Changes to this policy", id: "changes" },
];

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy - Sumang Oriental Store" },
      {
        name: "description",
        content:
          "How Sumang Oriental Store collects, uses and protects your personal information when you contact us or order through this website.",
      },
      { property: "og:title", content: "Privacy Policy - Sumang Oriental Store" },
      {
        property: "og:description",
        content: "How Sumang Oriental Store collects, uses and protects your personal information.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-terracotta">Legal</p>
      <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: October 2026</p>

      <div className="mt-10 space-y-8 text-foreground/90 [&_a]:text-terracotta [&_a]:underline [&_h2]:font-semibold [&_h2]:text-xl [&_h2]:text-foreground [&_h2]:scroll-mt-24 [&_h3]:font-semibold [&_h3]:mt-4 [&_li]:mt-2 [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        <section id="who-we-are">
          <h2>Who we are</h2>
          <p className="mt-3">
            Sumang Oriental Store is an African and Asian food shop at 12 Wellington Road, Rhyl,
            LL18 1BG. In this policy, "we", "us" and "our" mean Sumang Oriental Store. We are
            responsible for the personal information you give us through this website.
          </p>
          <p className="mt-3">If you have any questions about this policy, contact us:</p>
          <ul className="mt-3">
            <li>Phone: 07725 837575</li>
            <li>Email: litosumang@yahoo.co.uk</li>
            <li>Post: 12 Wellington Road, Rhyl, LL18 1BG</li>
          </ul>
        </section>

        <section id="what-information-we-collect">
          <h2>What information we collect</h2>
          <p className="mt-3">
            When you fill in a form on our website, we collect the details you give us. This may
            include your name, phone number, email address, town or area, and anything you write in
            your message, such as the products you are interested in.
          </p>
          <p className="mt-3">
            When you contact us by WhatsApp, phone or email, we keep a record of the conversation so
            we can deal with your order or question.
          </p>
          <p className="mt-3">
            Our website may also collect basic technical information, such as your browser type and
            the pages you visit, through cookies. See the Cookies section below.
          </p>
        </section>

        <section id="how-we-use-your-information">
          <h2>How we use your information</h2>
          <p className="mt-3">We use your information to:</p>
          <ul className="mt-3">
            <li>Reply to your enquiries and questions</li>
            <li>Take and arrange your orders</li>
            <li>Arrange delivery to your address</li>
            <li>Let you know about product availability you have asked about</li>
            <li>Keep basic records for our business</li>
          </ul>
          <p className="mt-3">
            We will not send you marketing messages unless you have asked us to. You can ask us to
            stop at any time.
          </p>
        </section>

        <section id="legal-reason">
          <h2>Our legal reason for using your information</h2>
          <p className="mt-3">Under UK data protection law, we use your information because:</p>
          <ul className="mt-3">
            <li>
              You have asked us to do something, such as reply to your enquiry or deliver an order
              (contract or steps before a contract)
            </li>
            <li>You have given us your consent by ticking the box on our forms</li>
            <li>We have a genuine business need to keep simple records (legitimate interests)</li>
          </ul>
        </section>

        <section id="who-we-share">
          <h2>Who we share your information with</h2>
          <p className="mt-3">We do not sell your information. We only share it with:</p>
          <ul className="mt-3">
            <li>
              Trusted companies that help us run our website and customer records, who must keep it
              safe and only use it as we instruct
            </li>
            <li>Anyone we are required to share it with by law</li>
          </ul>
        </section>

        <section id="how-long">
          <h2>How long we keep your information</h2>
          <p className="mt-3">
            We keep enquiry and order details for up to 2 years, unless we need to keep them longer
            for legal or accounting reasons. After that, we delete them securely.
          </p>
        </section>

        <section id="keeping-safe">
          <h2>Keeping your information safe</h2>
          <p className="mt-3">
            We take sensible steps to protect your information from being lost, misused or accessed
            without permission.
          </p>
        </section>

        <section id="your-rights">
          <h2>Your rights</h2>
          <p className="mt-3">You have the right to:</p>
          <ul className="mt-3">
            <li>Ask for a copy of the information we hold about you</li>
            <li>Ask us to correct anything that is wrong</li>
            <li>Ask us to delete your information</li>
            <li>Ask us to stop or limit how we use it</li>
            <li>Withdraw your consent at any time</li>
          </ul>
          <p className="mt-3">
            To use any of these rights, contact us using the details above. We will reply within one
            month.
          </p>
        </section>

        <section id="cookies">
          <h2>Cookies</h2>
          <p className="mt-3">
            Our website uses cookies, which are small files stored on your device. Some are needed
            for the website to work. Others help us understand how people use the site. You can
            accept or reject non-essential cookies using the banner when you first visit, and you
            can clear cookies in your browser settings at any time.
          </p>
        </section>

        <section id="links">
          <h2>Links to other websites</h2>
          <p className="mt-3">
            Our website links to other sites, such as WhatsApp, Google Maps and social media. We are
            not responsible for how those sites handle your information, so please check their
            privacy policies.
          </p>
        </section>

        <section id="complaint">
          <h2>Making a complaint</h2>
          <p className="mt-3">
            If you are unhappy with how we have handled your information, please contact us first so
            we can try to put it right. You also have the right to complain to the Information
            Commissioner's Office (ICO):
          </p>
          <ul className="mt-3">
            <li>Website: ico.org.uk</li>
            <li>Phone: 0303 123 1113</li>
          </ul>
        </section>

        <section id="changes">
          <h2>Changes to this policy</h2>
          <p className="mt-3">
            We may update this policy from time to time. The latest version will always be on this
            page.
          </p>
        </section>
      </div>

      <div className="mt-12 rounded-2xl border border-border/70 bg-secondary/40 p-6">
        <h2 className="text-lg font-semibold text-foreground">Need to get in touch?</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Questions about your information? We're happy to help.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <a
            href="tel:07725837575"
            className="btn-anim inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 font-medium text-foreground hover:bg-accent"
          >
            <Phone className="h-4 w-4" /> 07725 837575
          </a>
          <a
            href="mailto:litosumang@yahoo.co.uk"
            className="btn-anim inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 font-medium text-foreground hover:bg-accent"
          >
            <Mail className="h-4 w-4" /> Email
          </a>
          <a
            href="https://wa.me/447725837575"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-anim inline-flex items-center gap-2 rounded-md border border-leaf/40 bg-leaf/10 px-3 py-2 font-medium text-leaf hover:bg-leaf/20"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=12%20Wellington%20Road%2C%20Rhyl%2C%20LL18%201BG"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-anim inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 font-medium text-foreground hover:bg-accent"
          >
            <MapPin className="h-4 w-4" /> Directions
          </a>
        </div>
      </div>
    </div>
  );
}
