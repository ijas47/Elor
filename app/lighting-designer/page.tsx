import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { elorContact } from "@/lib/brands";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";

const TITLE = "Lighting Designer for Homes Across India";
const H1 = "Lighting designer for homes, hotels and shops across India";
const DESC =
  "Lighting designer and lighting design company for homes, hotels and shops in India. We plan each light before the ceiling closes. Design services are free*.";
const ANSWER =
  "Elor Lighting is a lighting design studio based in Kerala. We plan the lighting for homes, hotels and shops across India before the ceiling closes. You get a fixture-by-fixture plan with every light point, colour of light, dimming zones and a transparent estimate. Start on a video call or at our Kannur store. Design services are free*.";
const PATH = "/lighting-designer";
const CELESTIAL = "https://www.celestiallights.in";
const HERO_IMAGE = "/photos/living-room.jpg";
const HERO_ALT = "A living room at night with lit display shelves and warm seating";
const OG_IMAGE = "/images/lighting-designer/lighting-designer-hero.webp";
const OG_ALT = "A gold line drawing of a living and dining room at night with a ceiling plan of light points, downlights, cove light, a pendant and wall lights";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    images: [{ url: OG_IMAGE, width: 1200, height: 800, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: OG_IMAGE, alt: OG_ALT }],
  },
};

const faqs = [
  {
    q: "How much does a lighting designer cost in India?",
    a: "The first session is free. Design services are free*. A firm estimate for the lights comes with the plan, so you know the cost before you agree to anything.",
  },
  {
    q: "Do I need a lighting designer for a small flat?",
    a: "Not always. If you are changing one or two lights, you may not need a full plan. But if the ceiling is about to close, a plan saves you from points in the wrong place. We take single rooms as well as full houses.",
  },
  {
    q: "Can you work with my architect?",
    a: "Yes. We read the drawings, suggest changes where they help, and work with your site team so the scheme is built as drawn.",
  },
  {
    q: "Do you work outside Kerala?",
    a: "Yes. We design for any site in India and supply our own fittings. The design can be done without a visit. Installation needs the site: we install custom lights and give installation support for everything else.",
  },
  {
    q: "What should I send to start?",
    a: "The ceiling height, a floor plan or a marked photo, your city, and how the room is used. A picture of a light you like helps us size a custom piece.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${site.domain}${PATH}#webpage`,
      url: `${site.domain}${PATH}`,
      name: `${TITLE} | Elor Lighting`,
      headline: H1,
      description: DESC,
      inLanguage: "en-IN",
      dateModified: "2026-12-10",
      isPartOf: { "@type": "WebSite", name: site.name, url: site.domain },
      about: { "@id": `${site.domain}${PATH}#service` },
      breadcrumb: { "@id": `${site.domain}${PATH}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${site.domain}${HERO_IMAGE}` },
    },
    {
      "@type": "Service",
      "@id": `${site.domain}${PATH}#service`,
      name: H1,
      serviceType: "Lighting design",
      url: `${site.domain}${PATH}`,
      description: ANSWER,
      provider: {
        "@type": "Organization",
        "@id": `${site.domain}/#organization`,
        name: site.name,
        url: site.domain,
        telephone: elorContact.phone,
        email: site.email,
      },
      areaServed: { "@type": "Country", name: "India" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${site.domain}${PATH}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.domain },
        { "@type": "ListItem", position: 2, name: "Lighting designer", item: `${site.domain}${PATH}` },
      ],
    },
  ],
};

export default function LightingDesignerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Lighting designer", path: PATH }]} />
          <Reveal as="span">
            <span className="eyebrow">Lighting design studio · Across India</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              {H1}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>{ANSWER}</p>
            <p style={{ marginTop: 16 }}>
              Need a lighting designer for a home, or a lighting design company for a hotel or shop? The work is the same at heart. We decide how each space should look at night, then place every light to get there. We also make the custom pieces the plan needs. Fitting out a shop or showroom? Read our{" "}<Link href="/guides/shop-lighting-design" style={{ color: "var(--gold)" }}>shop lighting design guide</Link>.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="cta-ctas" style={{ justifyContent: "flex-start", marginTop: 30 }}>
              <MagneticButton href="/consultation" variant="gold">
                Book a consultation <span className="arr">→</span>
              </MagneticButton>
              <MagneticButton href={elorContact.whatsappHref} variant="ghost" external>
                WhatsApp us
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: 18, overflow: "hidden" }}>
            <Image src={HERO_IMAGE} alt={HERO_ALT} fill priority sizes="(max-width: 760px) 100vw, 760px" />
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <div className="register-row">
              <h2>What does a lighting designer do before the ceiling closes?</h2>
              <div>
                <p>
                  A lighting designer decides how each room should look at night, then places the light to get there. That work has to be done while the ceiling is still open. After the gypsum goes up, moving a point means cutting the ceiling.
                </p>
                <p style={{ marginTop: 16 }}>Here is what we settle on the plan:</p>
                <ul className="check-list" style={{ marginTop: 12 }}>
                  <li><span className="tick">✓</span><span><strong>Points.</strong> Where each light sits, drawn against the furniture, not a blank ceiling.</span></li>
                  <li><span className="tick">✓</span><span><strong>Circuits.</strong> A separate switch for each layer, so one room can have more than one mood.</span></li>
                  <li><span className="tick">✓</span><span><strong>Anchors.</strong> Heavy pieces are fixed into the slab, planned before the ceiling is built.</span></li>
                  <li><span className="tick">✓</span><span><strong>Colour of light.</strong> One warm or cool tone agreed for the room.</span></li>
                  <li><span className="tick">✓</span><span><strong>Scenes.</strong> The same lights set for a quiet evening, for guests, or for the art.</span></li>
                </ul>
                <p style={{ marginTop: 16 }}>
                  The full order we follow is in{" "}
                  <Link href="/guides/how-a-lighting-plan-is-built" style={{ color: "var(--gold)" }}>how a lighting plan is built</Link>.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>What do you get in an Elor lighting plan?</h2>
              <div>
                <p>You get a fixture-by-fixture plan. It covers four things:</p>
                <ul className="check-list" style={{ marginTop: 12 }}>
                  <li><span className="tick">✓</span><span>The position of every light.</span></li>
                  <li><span className="tick">✓</span><span>The colour temperature of each light.</span></li>
                  <li><span className="tick">✓</span><span>The dimming zones.</span></li>
                  <li><span className="tick">✓</span><span>A transparent estimate, so you see the cost before you agree to anything.</span></li>
                </ul>
                <p style={{ marginTop: 16 }}>
                  Want to see how this works in one room? Our{" "}
                  <Link href="/guides/living-room-lighting-design" style={{ color: "var(--gold)" }}>living room lighting design guide</Link> walks through the layers.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>How does it work?</h2>
              <div>
                <p>Our lighting design services follow four steps.</p>
                <ol style={{ marginTop: 12, paddingLeft: 20, display: "grid", gap: 8 }}>
                  <li><strong>Consult.</strong> The first session is free. It can be at your site, in our Kannur store, or on video. We listen before we recommend.</li>
                  <li><strong>Design.</strong> The fixture-by-fixture plan, with positions, colour temperature, dimming zones and a transparent estimate.</li>
                  <li><strong>Supply.</strong> Lights from our own range. You can see them glowing in a store before you commit. Delivered pan-India.</li>
                  <li><strong>Install.</strong> We install custom lights and give installation support for everything else.</li>
                </ol>
              </div>
            </div>

            <div className="register-row">
              <h2>Can you work with me anywhere in India?</h2>
              <div>
                <p>
                  Yes. Our office is in Kerala, and we design for any site in India. Send the floor plan, the ceiling section, and a photo of the site or a light you like. A video call covers the same first consultation you would get at our Kannur store.
                </p>
                <p style={{ marginTop: 16 }}>
                  We do not keep a showroom in other cities. To see the range under real light, you visit Kannur, or we walk you through it on video. Installation also needs someone on site. More on our{" "}
                  <Link href="/india" style={{ color: "var(--gold)" }}>across India page</Link>.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>Do you work as a lighting design studio for architects and interior designers?</h2>
              <div>
                <p>
                  Yes. We work from your drawings, a render, a CAD file or a dimensioned sketch. We send spec sheets before anything is built. For hotels and multi-unit projects, fixtures can be delivered in phases to match your handover. The details are on our{" "}
                  <Link href="/for/architects-and-designers" style={{ color: "var(--gold)" }}>page for architects and designers</Link>.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>What if the light you need does not exist?</h2>
              <div>
                <p>
                  Then we make it. Our factory builds chandeliers, cascades, cluster pendants and statement ceiling pieces, sized to your ceiling. A photo, a render or a sketch is enough to start. See how it works on{" "}
                  <Link href="/customisation" style={{ color: "var(--gold)" }}>customisation</Link>.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>Where do the lights come from?</h2>
              <div>
                <p>
                  Most of the plan is filled from Elor&rsquo;s own range, from basic fittings to custom pieces. If a ready light already fits the room, you can buy it from{" "}
                  <a href={CELESTIAL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)" }}>Celestial Lights, our sister store</a>. Celestial offers wholesale best rates, and we can match any quote.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>How do we compare with a lighting consultant or a showroom?</h2>
              <div>
                <p>
                  A lighting consultant usually advises and draws the plan. Many people use "consultant" and "designer" for the same job. A showroom sells lights. It may not plan where the points go in your ceiling.
                </p>
                <p style={{ marginTop: 16 }}>
                  At Elor, the person who writes your plan works with the team that supplies and makes the lights. So the plan you sign off is the plan that gets built.
                </p>
                <p style={{ marginTop: 16 }}>
                  If you only need one or two lights swapped, a full plan is more than you need. A shop visit may be enough.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>Lighting design in Kerala: where can I visit you?</h2>
              <div>
                <p>Looking for a lighting designer in Kerala? Our Kannur store is open now. Bring your drawings and see the lights lit before you choose.</p>
                <ul className="check-list" style={{ marginTop: 12 }}>
                  <li><span className="tick">✓</span><span><strong>Kannur (open):</strong> Celestial Lights, Philips Building, Kannur, Kerala 670005. Mon-Sat, 9:30 AM to 8:30 PM IST. Details on the <Link href="/stores/kannur" style={{ color: "var(--gold)" }}>Kannur store page</Link>.</span></li>
                  <li><span className="tick">✓</span><span><strong>Kozhikode (Calicut):</strong> Celestial Lights, opening soon</span></li>
                  <li><span className="tick">✓</span><span><strong>Kochi:</strong> Elor Lighting centre, opening soon</span></li>
                </ul>
                <p style={{ marginTop: 16 }}>
                  Live outside Kerala? The same plan can be done on a video call. All store details are on our{" "}
                  <Link href="/stores" style={{ color: "var(--gold)" }}>stores page</Link>.
                </p>
              </div>
            </div>
          </div>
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
                <details className="faq-item" name="lighting-designer-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
          <p className="form-note" style={{ marginTop: 32, textAlign: "center" }}>
            Planning the house yourself first? Read our{" "}
            <Link href="/guides/home-lighting-design" style={{ color: "var(--gold)" }}>home lighting design guide</Link>.
          </p>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight" style={{ textAlign: "center" }}>
          <Reveal>
            <h2 className="h-lg">Ready to plan your lighting?</h2>
            <p className="lede" style={{ marginTop: 16 }}>Tell us about your space. We reply within one working day.</p>
            <div className="cta-ctas" style={{ marginTop: 28 }}>
              <MagneticButton href="/consultation" variant="gold">
                Book a consultation <span className="arr">→</span>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
