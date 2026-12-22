import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { site, stores } from "@/lib/site";
import { elorContact } from "@/lib/brands";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";

const TITLE = "Celestial Lights Kannur | Open Mon-Sat 9:30 AM-8:30 PM";
const DESC =
  "Celestial Lights Kannur, Philips Building, 670005. Open Mon-Sat, 9:30 AM to 8:30 PM. Ready lights at wholesale best rates. Design services are free*.";
const PATH = "/stores/kannur";
const CELESTIAL = "https://www.celestiallights.in";
const IMAGE = "/lifestyle/hero-4.jpg";
const IMAGE_ALT = "Custom chandelier lighting in Kannur";
const store = stores.find((s) => s.city === "Kannur")!;

const faqs = [
  {
    q: "Can I just walk in, or do I need an appointment?",
    a: "Walk-ins are welcome during store hours. Booking a consultation ahead means we can prepare mood boards and a cost range before you arrive.",
  },
  {
    q: "Can I buy from the floor?",
    a: "Yes. The store carries the Celestial Lights ready collection to see and buy on the spot, and also takes custom briefs for anything you cannot find on the floor.",
  },
  {
    q: "Do you have fancy lights and chandeliers in Kannur?",
    a: `Ask the store what is on the floor today. This page has no stock list, so call ${store.phone} or WhatsApp before you visit. If you cannot find the chandelier you want, Elor can make one from a photo. The chandelier pricing guide shows what ready and custom pieces cost, and how to choose a chandelier shop lists what to ask any shop.`,
  },
  {
    q: "Is design free?",
    a: "Design services are free*. Elor does the design work. Book a consultation to start.",
  },
  {
    q: "Do you only serve Kannur, or the wider district?",
    a: "The Kannur store serves the whole district and nearby towns for consultation and installation support. We install custom lights and give installation support for everything else.",
  },
  {
    q: "Do you deliver outside Kannur?",
    a: "Yes. We deliver pan-India from the Kannur store, and by phone or online order.",
  },
  {
    q: "How long does a custom piece take from the Kannur store?",
    a: "Most custom pieces are designed, fabricated and installed within 3 to 6 weeks after the brief is agreed.",
  },
];

const guideLinks = [
  { href: "/guides/home-lighting-design", label: "Home lighting design" },
  { href: "/guides/chandelier-for-living-room", label: "Living room chandeliers" },
  { href: "/guides/ceiling-and-lighting-design", label: "False ceiling lighting design" },
  { href: "/guides/bedroom-lighting-design", label: "Bedroom lighting design" },
  { href: "/guides/kitchen-lighting-design", label: "Kitchen lighting design" },
  { href: "/guides/staircase-lighting-design", label: "Staircase lighting design" },
  { href: "/guides/how-to-choose-a-custom-chandelier", label: "How to choose a custom chandelier" },
  { href: "/guides", label: "All lighting guides" },
];

const storeSchema = {
  "@context": "https://schema.org",
  "@type": "LightingStore",
  "@id": `${site.domain}${PATH}#store`,
  name: "Celestial Lights, Kannur",
  description: DESC,
  image: `${site.domain}${IMAGE}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Philips Building",
    addressLocality: "Kannur",
    addressRegion: "Kerala",
    postalCode: "670005",
    addressCountry: "IN",
  },
  telephone: store.phone,
  email: site.email,
  openingHours: "Mo-Sa 09:30-20:30",
  url: `${site.domain}${PATH}`,
  hasMap: store.maps,
  parentOrganization: { "@id": `${site.domain}/#organization` },
  areaServed: { "@type": "City", name: "Kannur" },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${site.domain}${PATH}#webpage`,
  url: `${site.domain}${PATH}`,
  name: TITLE,
  headline: "Celestial Lights in Kannur, with Elor design on site",
  description: DESC,
  inLanguage: "en-IN",
  isPartOf: { "@id": `${site.domain}/#website` },
  about: { "@id": `${site.domain}${PATH}#store` },
  breadcrumb: { "@id": `${site.domain}${PATH}#breadcrumb` },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PATH,
    siteName: site.name,
    title: TITLE,
    description: DESC,
    images: [{ url: "/photos/crystal-low.jpg", width: 2800, height: 1866, alt: "A crystal chandelier seen from below in a tall room" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: ["/photos/crystal-low.jpg"],
  },
};

export default function KannurStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            ...breadcrumbSchema([
              { name: "Stores", path: "/stores" },
              { name: "Kannur", path: PATH },
            ]),
            "@id": `${site.domain}${PATH}#breadcrumb`,
          }),
        }}
      />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: "Stores", path: "/stores" }, { name: "Kannur", path: PATH }]} />
          <div className="split" style={{ alignItems: "center" }}>
            <div>
              <Reveal as="span">
                <span className="eyebrow">{store.brand}, Kannur</span>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="h-xl" style={{ marginTop: 18 }}>
                  Celestial Lights in Kannur, with Elor design on site
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <ul className="check-list" style={{ marginTop: 22 }}>
                  <li>
                    <span className="tick">✓</span>
                    This is the Celestial Lights store and experience centre in Kannur, at Philips
                    Building, Kannur, Kerala 670005.
                  </li>
                  <li>
                    <span className="tick">✓</span>
                    You can walk in and buy from the ready collection on the floor.
                  </li>
                </ul>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="lede" style={{ marginTop: 22 }}>
                  Celestial Lights in Kannur is the light shop and experience centre where you can see and buy the ready collection, with Elor design on site. It is at Philips Building, Kannur, Kerala 670005, open Mon-Sat, 9:30 AM to 8:30 PM IST. You can walk in, or book ahead. Design services are free*.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="cta-ctas" style={{ justifyContent: "flex-start", marginTop: 30 }}>
                  <MagneticButton href="/consultation" variant="gold">
                    Book a Consultation <span className="arr">→</span>
                  </MagneticButton>
                  <MagneticButton href={elorContact.whatsappHref} variant="ghost" external>
                    WhatsApp Us
                  </MagneticButton>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="split-media frame">
              <Image
                src={IMAGE}
                alt={IMAGE_ALT}
                fill
                sizes="(max-width: 1020px) 100vw, 50vw"
                priority
                style={{ objectFit: "cover" }}
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal>
            <p className="lede">
              The ready fittings are on the floor. A custom piece starts from a photo, a render, or a sketch, and we measure the ceiling before we build. Most custom pieces take 3 to 6 weeks after the brief is agreed.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap">
          <div className="sec-head">
            <div className="stack-sm">
              <Reveal as="span">
                <span className="eyebrow">Visit us</span>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="h-lg">Visit the Kannur store</h2>
              </Reveal>
            </div>
          </div>
          <Reveal delay={0.12}>
            <div className="store-card" style={{ maxWidth: 420 }}>
              <div className="store-city">{store.city}</div>
              <div className="store-brand">{store.brand}</div>
              <p>
                <span className="store-k">Address</span>
                {store.address}
              </p>
              <p>
                <span className="store-k">Hours</span>
                Mon-Sat, 9:30 AM to 8:30 PM IST
              </p>
              <p>
                <span className="store-k">Phone</span>
                <a href={store.phoneHref} style={{ color: "var(--text-dim)" }}>
                  {store.phone}
                </a>
              </p>
              <p>
                <span className="store-k">WhatsApp</span>
                <a href={elorContact.whatsappHref} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-dim)" }}>
                  {elorContact.whatsapp}
                </a>
              </p>
              <a className="store-link" href={store.maps} target="_blank" rel="noopener noreferrer">
                Get directions →
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="form-note" style={{ marginTop: 16 }}>
              The map link is a search for Philips Building, Kannur, Kerala 670005. It is not a claimed street pin.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="lede" style={{ marginTop: 22 }}>
              Walk-ins are welcome during store hours. Booking a consultation ahead means we can prepare mood boards and a cost range before you arrive.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">What can you see at the Kannur store?</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              You can see the ready lights on the showroom floor and buy them on the spot. The Elor design desk is in the same store, so you can plan a room or a custom piece on the same visit.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="check-list" style={{ marginTop: 22 }}>
              <li>
                <span className="tick">✓</span>
                <span>
                  <strong>Ready lights.</strong> The Celestial Lights ready collection is on the floor, to see and to take home. Ready lights are sold at wholesale best rates.
                </span>
              </li>
              <li>
                <span className="tick">✓</span>
                <span>
                  <strong>The showroom collection.</strong> This page has no stock list. What is on the floor is what you can buy today, so call or WhatsApp before you travel if you want one certain piece.
                </span>
              </li>
              <li>
                <span className="tick">✓</span>
                <span>
                  <strong>The Elor design desk.</strong> Bring your room plan or a picture of a light you like.
                </span>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="lede" style={{ marginTop: 22 }}>
              Got a price from another shop? Bring it with you. We can match any quote.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lede" style={{ marginTop: 16 }}>
              The ready range is sold by our sister store,{" "}
              <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights</a>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">How do you get to Celestial Lights Kannur?</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              The store is at Philips Building, Kannur, Kerala 670005. Tap Get directions in the store details above to open the map.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 16 }}>
              The map link searches for the building, so it may not drop you at the door. If you are not sure of the last turn, call the store on{" "}
              <a href={store.phoneHref} style={{ color: "var(--gold)" }}>
                {store.phone}
              </a>
              {" "}during store hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">Can you visit with a floor plan or a photo?</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Yes. Walk-ins are welcome during store hours, and you can bring a floor plan, a photo, a render or a sketch. A custom piece can start from any of these, and we measure the ceiling before we build.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lede" style={{ marginTop: 16 }}>
              A walk-in works well if you want to buy a ready light. For a full room plan, book ahead, so the mood boards and cost range are ready when you arrive. The first session is free.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 16 }}>
              Custom chandeliers are made in crystal, glass, metal or acrylic. Elor writes the plan and makes the custom piece. You can{" "}
              <Link href="/customisation" style={{ color: "var(--gold)" }}>
                send a picture on customisation
              </Link>
              {" "}or{" "}
              <Link href="/consultation" style={{ color: "var(--gold)" }}>
                book a consultation
              </Link>
              .
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="lede" style={{ marginTop: 16 }}>
              We install custom lights and give installation support for everything else, with warranty up to 5 years.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">Do you serve Kochi and Kozhikode?</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Yes for design work, but there is no store open there yet. The{" "}
              <Link href="/stores/kochi" style={{ color: "var(--gold)" }}>
                Kochi store
              </Link>
              {" "}and the{" "}
              <Link href="/stores/kozhikode" style={{ color: "var(--gold)" }}>
                Kozhikode store
              </Link>
              {" "}are both opening soon. Until then, we still design and make lighting for Kochi and Kozhikode projects, with the consultation at your site or on video.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 16 }}>
              If you want to see lights in person today, the Kannur store is the one that is open. See{" "}
              <Link href="/stores" style={{ color: "var(--gold)" }}>
                all our stores
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal>
            <h2 className="h-lg" style={{ textAlign: "center", marginBottom: 56 }}>
              Questions, answered
            </h2>
          </Reveal>
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="faq-item" name="kannur-store-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">
                    {f.q === "Is design free?" ? (
                      <>
                        Design services are free*. Elor does the design work.{" "}
                        <Link href="/consultation" style={{ color: "var(--gold)" }}>
                          Book a consultation
                        </Link>
                        {" "}to start.
                      </>
                    ) : f.q === "Do you have fancy lights and chandeliers in Kannur?" ? (
                      <>
                        Ask the store what is on the floor today. This page has no stock list, so call{" "}
                        <a href={store.phoneHref} style={{ color: "var(--gold)" }}>
                          {store.phone}
                        </a>
                        {" "}or WhatsApp before you visit. If you cannot find the chandelier you want, Elor can make one from a photo. The{" "}
                        <Link href="/guides/chandelier-pricing-guide" style={{ color: "var(--gold)" }}>
                          chandelier pricing guide
                        </Link>
                        {" "}shows what ready and custom pieces cost, and{" "}
                        <Link href="/guides/how-to-choose-a-chandelier-shop" style={{ color: "var(--gold)" }}>
                          how to choose a chandelier shop
                        </Link>
                        {" "}lists what to ask any shop.
                      </>
                    ) : (
                      f.a
                    )}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <h2 className="h-lg">Lighting guides</h2>
          <p className="lede" style={{ marginTop: 16 }}>
            {guideLinks.map((item, i) => (
              <span key={item.href}>
                {i > 0 ? " · " : ""}
                <Link href={item.href} style={{ color: "var(--gold)" }}>
                  {item.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight" style={{ textAlign: "center" }}>
          <Reveal>
            <h2 className="h-lg">Ready to plan your Kannur space?</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ margin: "16px auto 0" }}>
              See what a custom piece costs in the{" "}
              <Link href="/guides/chandelier-pricing-guide" style={{ color: "var(--gold)" }}>
                pricing guide
              </Link>
              , or{" "}
              <Link href="/consultation" style={{ color: "var(--gold)" }}>
                book a consultation
              </Link>
.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
