import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";

const PATH = "/collections";
const DESC =
  "See photographs of Elor chandeliers, pendants and wall lights. Send a picture to have a piece made, or ask Celestial Lights on WhatsApp.";

export const metadata: Metadata = {
  title: "Chandeliers, Pendants & Wall Lights",
  description: DESC,
  alternates: { canonical: PATH },
};

// ELO-172 refresh: the photo placeholder is replaced with Elor product photos
// from the Google Drive folder ELOR IMAGES (Omar confirmed on 25 Dec 2026 that
// the Drive photos are Elor's own work). Photos are grouped by what is visible.
// No captions: alt text only, describing what is visible.

type Photo = { src: string; alt: string };

const groups: { heading: string; photos: Photo[] }[] = [
  {
    heading: "Chandeliers and cascades",
    photos: [
      { src: "/collections/staircase-cascade.jpg", alt: "A red crystal cascade built to fall the height of a spiral stair" },
      { src: "/images/collections/cascade-glowing-drops.webp", alt: "A long cascade of small glowing drops hanging in a curve from the ceiling" },
      { src: "/images/collections/teardrop-cluster-staircase.webp", alt: "A cluster of dark teardrop pendants hanging at different heights beside a staircase" },
    ],
  },
  {
    heading: "Pendant lights",
    photos: [
      { src: "/images/collections/three-amber-pendants.webp", alt: "Three amber glass pendants hanging at different heights from one round ceiling plate" },
      { src: "/images/collections/amber-drop-pendant.webp", alt: "A single amber glass pendant shaped like a long drop" },
      { src: "/images/collections/globe-loop-pendant.webp", alt: "A white globe pendant held inside a tall curved loop" },
      { src: "/images/collections/globe-dark-bands-pendant.webp", alt: "A pendant with a white globe set inside curved dark bands" },
      { src: "/images/collections/black-cone-pendants.webp", alt: "Three black cone pendants with warm gold insides, hanging at different heights" },
      { src: "/images/collections/white-gold-band-pendant.webp", alt: "A round white pendant with a gold band and a smaller white bowl below" },
      { src: "/images/collections/ring-pendants-dining.webp", alt: "Two thin ring pendants hanging above a dining table" },
      { src: "/images/collections/five-glass-pendants-bar.webp", alt: "Five small glass pendants hanging in a row from a black bar" },
    ],
  },
  {
    heading: "Wall lights",
    photos: [
      { src: "/images/collections/globe-wall-light.webp", alt: "A wall light with a round white glass globe on a curved arm" },
      { src: "/images/collections/patterned-shade-wall-light.webp", alt: "A wall light with a dark patterned shade and thin rods hanging below" },
      { src: "/images/collections/lantern-wall-light.webp", alt: "A lantern style wall light with a dark frame and warm glass" },
    ],
  },
];

// Also serialized into FAQPage schema below. Keep in sync with what's on the page.
const faqs = [
  { q: "How do I ask for a custom piece?", a: "Send a picture of the light you want. You can also use the Create a Custom Piece link on this page." },
  { q: "How do I ask what is in stock?", a: "WhatsApp Celestial Lights with the See the range button on this page and ask what is in stock." },
  { q: "Can I start with a picture?", a: "Yes. Send a picture of a light you like, and we can start from that." },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${site.domain}${PATH}#webpage`,
      url: `${site.domain}${PATH}`,
      name: "Chandeliers, Pendants & Wall Lights",
      headline: "Chandeliers, Pendants & Wall Lights",
      description: DESC,
      isPartOf: { "@type": "WebSite", name: "Elor Lighting", url: site.domain },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.domain}${PATH}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const linkStyle = { color: "var(--gold)" };

export default function Collections() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([{ name: "Collections", path: PATH }])),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: "Collections", path: PATH }]} />
          <div className="split" style={{ alignItems: "center" }}>
            <div>
              <Reveal as="span"><span className="eyebrow">The collection</span></Reveal>
              <Reveal delay={0.06}>
                <h1 className="h-xl" style={{ marginTop: 18, maxWidth: "16ch" }}>
                  Chandeliers, pendants and <span className="serif-i">wall lights</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="lede" style={{ marginTop: 22 }}>
                  This page shows photographs of lights from the Elor range,
                  including chandeliers and pendant lights. To have something
                  made, send a picture. To ask what is in stock, WhatsApp{" "}
                  {site.shopLabel}. Have a quote for the same lights from
                  somewhere else?{" "}
                  <a href="https://www.celestiallights.in" target="_blank" rel="noopener noreferrer">Celestial Lights, our sister store</a>
                  , can match any quote. For lights outside the house, see our{" "}
                  <a href="/guides/outdoor-balcony-lighting-kerala" style={linkStyle}>outdoor and balcony lighting guide</a>.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="cta-ctas" style={{ justifyContent: "flex-start", marginTop: 32 }}>
                  <MagneticButton href="/customisation" variant="gold">
                    Create a Custom Piece <span className="arr">→</span>
                  </MagneticButton>
                  <MagneticButton href={site.shopUrl} variant="ghost" external>
                    {site.shopCta}
                  </MagneticButton>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="split-media frame">
              <Image src="/collections/staircase-cascade.jpg" alt="A red crystal cascade built to fall the height of a spiral stair" fill sizes="(max-width: 1020px) 100vw, 50vw" priority style={{ objectFit: "cover" }} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="register">
            <div className="register-row">
              <h2>What does the Elor range look like?</h2>
              <div>
                <p>
                  The photos below show lights from the Elor range. They are grouped by what you can see: chandeliers and cascades, pendant lights, and wall lights. Each photo shows one light or one set, so use them to spot a style you like.
                </p>
                <p style={{ marginTop: 16 }}>
                  A photo cannot show everything. Size, finish and how a light looks in your room are easier to judge when you ask. If you like a style but want it changed, send the picture and ask.
                </p>
              </div>
            </div>

            {groups.map((g) => (
              <div className="register-row" key={g.heading}>
                <h3>{g.heading}</h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                    gap: 16,
                  }}
                >
                  {g.photos.map((p) => (
                    <figure key={p.src} style={{ margin: 0 }}>
                      <div
                        style={{
                          position: "relative",
                          aspectRatio: "3 / 4",
                          borderRadius: 18,
                          overflow: "hidden",
                          background: "rgba(128,128,128,0.08)",
                        }}
                      >
                        <Image
                          src={p.src}
                          alt={p.alt}
                          fill
                          sizes="(max-width: 760px) 50vw, 300px"
                          style={{ objectFit: "contain" }}
                        />
                      </div>
                    </figure>
                  ))}
                </div>
              </div>
            ))}

            <div className="register-row">
              <h2>How do you have a piece made?</h2>
              <div>
                <p>
                  To have something made, send a picture. A photo of a light you like is enough to start. Design services are free*.
                </p>
                <div className="cta-ctas" style={{ justifyContent: "flex-start", marginTop: 24 }}>
                  <MagneticButton href="/customisation" variant="gold">
                    Create a Custom Piece <span className="arr">→</span>
                  </MagneticButton>
                </div>
              </div>
            </div>

            <div className="register-row">
              <h2>How do you ask what is in stock?</h2>
              <div>
                <p>
                  To ask what is in stock, WhatsApp {site.shopLabel}. Have a quote for the same lights from somewhere else?{" "}
                  <a href="https://www.celestiallights.in" target="_blank" rel="noopener noreferrer" style={linkStyle}>Celestial Lights, our sister store</a>
                  , can match any quote.
                </p>
                <div className="cta-ctas" style={{ justifyContent: "flex-start", marginTop: 24 }}>
                  <MagneticButton href={site.shopUrl} variant="ghost" external>
                    {site.shopCta}
                  </MagneticButton>
                </div>
                <p style={{ marginTop: 24 }}>
                  The photos on this page are a sample of the range, not the full list. If you do not see the style you want, ask.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="wrap">
          <Reveal><h2 className="h-lg" style={{ textAlign: "center", marginBottom: 56 }}>Questions, answered</h2></Reveal>
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="faq-item" name="collections-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
