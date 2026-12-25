import type { Metadata } from "next";
import Link from "next/link";
import { GuideLinks } from "@/components/ui/GuideLinks";
import Image from "next/image";
import { site } from "@/lib/site";
import { elorContact } from "@/lib/brands";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

// ELO-132 refresh of /customisation. Custom-fabrication page: no Celestial
// mention or link in the page body. Photos: only the hero that was already
// live on this page. The four reused guide photos were added after Omar
// confirmed on 25 Dec 2026 that the photos in the Google Drive are Elor's own work.

const PATH = "/customisation";
const TITLE = "Custom Chandeliers in India, Made to Your Design";
const H1 = "Send us a picture. We build your custom chandelier, anywhere in India.";
const DESC =
  "Custom chandeliers for any site in India. Send a photo or sketch, get a firm price before you commit, and Elor makes and installs the piece.";
const ANSWER =
  "Elor designs, makes and installs custom chandeliers for any site in India. A photo, a render or a sketch is a full brief, so you do not need drawings. We measure your ceiling, give you a firm price before you commit, and build the piece by hand in our workshop. Delivery is pan-India, and our crew installs it.";
const HERO_IMAGE = "/lifestyle/lobby-canopy.jpg";
const HERO_ALT = "A black sculptural chandelier filling a bright lobby";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
};

// Also serialized into HowTo schema below. Keep in sync with what's on the page.
const processSteps = [
  { h: "Send a picture", p: "A Pinterest screenshot, a hotel photo, a 3D render from your architect or a rough sketch all work. No image at all? Describe the feeling and the space, and we sketch options for you to pick from." },
  { h: "Measure", p: "We confirm your ceiling height, drop, diameter and mounting, so the piece fits its exact space." },
  { h: "Design", p: "We turn your reference into a design we can build, and quote it firm before you commit." },
  { h: "Fabricate", p: "The piece is built by hand in our workshop, in crystal, glass, metal, acrylic or LED." },
  { h: "Install", p: "Our crew hangs, aims and tunes the light. You get one warranty, up to 5 years." },
];

// Also serialized into FAQPage schema below. Keep questions and answers in
// sync with what's actually asked on the page, word for word.
const faqs = [
  { q: "Can you copy a chandelier from a photo?", a: "Yes. The picture is the brief. A Pinterest screenshot, a hotel photo, a magazine page or a rough sketch all work. We turn it into a design we can build and confirm the sizes with you." },
  { q: "Do you deliver outside Kerala?", a: "Yes. Our office and open store are in Kerala, but we design for any site in India. Delivery is pan-India." },
  { q: "Who installs it?", a: "We do. Our crew installs custom lights, and we give installation support for everything else. Custom pieces carry a warranty of up to 5 years." },
  { q: "Can it hang from a false ceiling?", a: "Not from the false ceiling itself. The anchor goes into the concrete slab above, and the rod comes down through the ceiling. It is easiest before the ceiling closes." },
  { q: "What does it cost?", a: "There is no list price for custom work. We measure, design and give you a firm price before you commit. The first session is free. See the pricing guide for what moves the price." },
  { q: "How do I start?", a: "Send a photo on WhatsApp or book a consultation. A rough size and your ceiling type are enough to begin." },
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
      dateModified: "2026-12-14",
      isPartOf: { "@type": "WebSite", name: site.name, url: site.domain },
      about: { "@id": `${site.domain}${PATH}#service` },
      breadcrumb: { "@id": `${site.domain}${PATH}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${site.domain}${HERO_IMAGE}` },
    },
    {
      "@type": "Service",
      "@id": `${site.domain}${PATH}#service`,
      name: "Custom chandelier design, fabrication and installation",
      serviceType: "Custom chandelier fabrication and installation",
      provider: {
        "@type": "Organization",
        "@id": `${site.domain}/#organization`,
        name: site.name,
        url: site.domain,
      },
      areaServed: { "@type": "Country", name: "India" },
      description: ANSWER,
      url: `${site.domain}${PATH}`,
    },
    {
      "@type": "HowTo",
      name: "How a custom chandelier from Elor works",
      description: "It takes five steps, and you see a firm price before anything is built.",
      step: processSteps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.h,
        text: s.p,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${site.domain}${PATH}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.domain },
        { "@type": "ListItem", position: 2, name: "Customisation", item: `${site.domain}${PATH}` },
      ],
    },
  ],
};

const linkStyle = { color: "var(--gold)" };

export default function Customisation() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: "Customisation", path: PATH }]} />
          <div className="split" style={{ alignItems: "center" }}>
            <div>
              <Reveal as="span"><span className="eyebrow">Custom chandeliers · Our specialty</span></Reveal>
              <Reveal delay={0.06}>
                <h1 className="h-xl" style={{ marginTop: 18 }}>
                  {H1}
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="lede" style={{ marginTop: 22 }}>{ANSWER}</p>
                <p style={{ marginTop: 16 }}>
                  This page is for you if you have seen a light you love and cannot buy it, or if your ceiling needs a size no shop carries. It covers how the work runs, what it costs, how long it takes, and what your ceiling can hold.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="cta-ctas" style={{ justifyContent: "flex-start", marginTop: 30 }}>
                  <MagneticButton href={elorContact.whatsappHref} variant="gold" external>WhatsApp a Photo <span className="arr">→</span></MagneticButton>
                  <MagneticButton href="/consultation" variant="ghost">Book a Consultation</MagneticButton>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="split-media frame">
              <Image src={HERO_IMAGE} alt={HERO_ALT} fill sizes="(max-width: 1020px) 100vw, 50vw" priority style={{ objectFit: "cover" }} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="register">
            <div className="register-row">
              <h2>How does a custom chandelier from Elor work?</h2>
              <div>
                <p>It takes five steps, and you see a firm price before anything is built.</p>
                <ol style={{ marginTop: 12, paddingLeft: 20, display: "grid", gap: 8 }}>
                  {processSteps.map((s) => (
                    <li key={s.h}><strong>{s.h}.</strong> {s.p}</li>
                  ))}
                </ol>
                <p style={{ marginTop: 16 }}>
                  One honest catch: a photo does not tell us your sizes. That is why we measure first. A rough size from you is enough to start.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>What does a custom chandelier cost in India?</h2>
              <div>
                <p>
                  A custom chandelier has no list price, because no two pieces are the same. We measure your space, design the piece and give you a firm price before you commit. The first session is free, and you only pay once you approve the design.
                </p>
                <p style={{ marginTop: 16 }}>Four things move the price:</p>
                <ul className="check-list" style={{ marginTop: 12 }}>
                  <li><span className="tick">✓</span><span><strong>Size and drop.</strong> Scale is the biggest driver. A small flush piece and a tall duplex cascade are different jobs.</span></li>
                  <li><span className="tick">✓</span><span><strong>Material.</strong> Crystal, hand-blown glass, brass and marble all cost different amounts.</span></li>
                  <li><span className="tick">✓</span><span><strong>How hard it is to build.</strong> A single ring costs less than a cascade with many layers and hand-set crystal.</span></li>
                  <li><span className="tick">✓</span><span><strong>Your site.</strong> Ceiling height, mounting and access change the install work.</span></li>
                </ul>
                <p>
                  For a sense of scale, our <Link href="/guides/chandelier-pricing-guide" style={linkStyle}>chandelier pricing guide</Link> lists ready statement chandeliers at ₹20,000 to ₹50,000, and large or duplex ready pieces at ₹45,000 to ₹70,000+. A custom piece can cost about the same as a large ready piece, or a lot more. It depends on the material and the build.
                </p>
                <p style={{ marginTop: 16 }}>
                  Design services are free*. Already have a price from another maker? Send it to us. We can match any quote.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>How long does a custom chandelier take?</h2>
              <div>
                <p>
                  Most pieces are designed, made and installed within 3 to 6 weeks, depending on size and finish. You get a firm timeline with the quote, before you commit.
                </p>
                <p style={{ marginTop: 16 }}>
                  That is slower than buying ready. Ready pieces ship faster, because nothing has to be designed or built first. If you have a move-in date, tell us on day one.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>What can we make?</h2>
              <div>
                <p>
                  Chandeliers, cascades, cluster pendants and statement ceiling pieces. If it hangs and it glows, we can make it. We work in crystal, glass, metal, acrylic and LED, at any drop and diameter.
                </p>
                <ul className="check-list" style={{ marginTop: 12 }}>
                  <li><span className="tick">✓</span><span><strong>Chandeliers</strong> for a living room or over a dining table, sized to the table or the seating below.</span></li>
                  <li><span className="tick">✓</span><span><strong>Cascades</strong> for duplex stairs and double-height spaces, built to the exact height between floors.</span></li>
                  <li><span className="tick">✓</span><span><strong>Cluster pendants</strong>, a group of lights hung together as one piece.</span></li>
                  <li><span className="tick">✓</span><span><strong>Statement ceiling pieces</strong> for lobbies, banquet halls and hotels, including matching sets across rooms.</span></li>
                </ul>
                <figure style={{ marginTop: 24, marginBottom: 0 }}>
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "4 / 3",
                      borderRadius: 18,
                      overflow: "hidden",
                    }}
                  >
                    <Image src="/images/guides/chandelier-pricing-guide/dining-chandelier.webp" alt="A brass chandelier hanging over a dining table in a modern apartment" fill sizes="(max-width: 760px) 100vw, 480px" />
                  </div>
                </figure>
                <figure style={{ marginTop: 16, marginBottom: 0 }}>
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "4 / 3",
                      borderRadius: 18,
                      overflow: "hidden",
                    }}
                  >
                    <Image src="/images/guides/staircase-lighting-design/crystal-cascade-staircase.webp" alt="A red crystal cascade chandelier hung in a spiral stair" fill sizes="(max-width: 760px) 100vw, 480px" />
                  </div>
                </figure>
                <figure style={{ marginTop: 16, marginBottom: 0 }}>
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "4 / 3",
                      borderRadius: 18,
                      overflow: "hidden",
                    }}
                  >
                    <Image src="/images/guides/how-to-choose-a-custom-chandelier/custom-lobby-chandelier.webp" alt="A large custom chandelier of dark hanging shards in a double-height lobby" fill sizes="(max-width: 760px) 100vw, 480px" />
                  </div>
                </figure>
                <p>
                  Each material has a trade-off. Crystal sparkles, but it shows dust faster, more so in a room with a fan. Untreated brass pits in salt air, so on the coast the finish has to be chosen for the room. The <Link href="/guides/brass-chandelier" style={linkStyle}>brass chandelier guide</Link> explains that choice.
                </p>
                <p style={{ marginTop: 16 }}>
                  Not sure what you need yet? Read <Link href="/guides/how-to-choose-a-custom-chandelier" style={linkStyle}>how to choose a custom chandelier</Link>, or get a starting size from the <Link href="/guides/chandelier-size-calculator" style={linkStyle}>chandelier size calculator</Link>.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>Which ceilings can hold a custom chandelier?</h2>
              <div>
                <p>
                  Only the concrete slab. A gypsum or POP false ceiling cannot hold a chandelier. Every chandelier has to be anchored into the RCC slab above, with an anchor rated for at least four times the fixture&rsquo;s weight.
                </p>
                <p style={{ marginTop: 16 }}>
                  That matters because chandeliers are heavy. A mid-size crystal chandelier is often 15 to 30 kg. Large pieces with many tiers run 40 to 80 kg.
                </p>
                <ul className="check-list" style={{ marginTop: 12 }}>
                  <li><span className="tick">✓</span><span><strong>Best time to plan:</strong> before the false ceiling closes. The anchor and the wiring go in together.</span></li>
                  <li><span className="tick">✓</span><span><strong>Ceiling already finished?</strong> It can still be done. We open a small section at the mounting point, set the anchor and make good the ceiling. It is more work than doing it early.</span></li>
                  <li><span className="tick">✓</span><span><strong>Got a ceiling fan?</strong> Hang the two on separate points, with at least 600 mm of clear air between the chandelier&rsquo;s edge and the blade tips.</span></li>
                </ul>
                <figure style={{ marginTop: 24, marginBottom: 0 }}>
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "4 / 3",
                      borderRadius: 18,
                      overflow: "hidden",
                    }}
                  >
                    <Image src="/images/guides/false-ceiling-chandelier-weight/chandelier-from-recessed-ceiling-tray.webp" alt="A crystal chandelier hanging from a recessed ceiling tray in a double-height living room" fill sizes="(max-width: 760px) 100vw, 480px" />
                  </div>
                </figure>
                <p>
                  The full details are in our guides to <Link href="/guides/false-ceiling-chandelier-weight" style={linkStyle}>false ceiling chandelier weight</Link> and <Link href="/guides/chandelier-with-ceiling-fan" style={linkStyle}>a chandelier with a ceiling fan</Link>.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>Should you buy a ready chandelier or go custom?</h2>
              <div>
                <p>
                  Buy ready if a piece already fits your drop, width and finish. It is quicker, and you can see it before you pay.
                </p>
                <p style={{ marginTop: 16 }}>
                  Go custom when the space is unusual, the stair turns, the finish has to match your woodwork, or you need several matching pieces. That is the work Elor does.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>Can you visit us for a custom chandelier in Kerala?</h2>
              <div>
                <p>
                  Our office and our open store are in Kerala. In Kannur, you can visit our store at Philips Building, Kannur, Kerala 670005. It is open Mon-Sat, 9:30 AM to 8:30 PM IST. See the ready range, and bring your photo to talk about a custom piece. Store details are on the <Link href="/stores/kannur" style={linkStyle}>Kannur store page</Link>.
                </p>
                <p style={{ marginTop: 16 }}>
                  Our Kochi and Kozhikode stores are opening soon. Outside Kannur, you can book a remote consultation from anywhere in India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brief */}
      <section className="sec glow-top" id="brief">
        <div className="wrap-tight">
          <div className="sec-head" style={{ justifyContent: "center", textAlign: "center", flexDirection: "column", alignItems: "center" }}>
            <Reveal as="span"><span className="eyebrow center">Send your reference</span></Reveal>
            <Reveal delay={0.06}><h2 className="h-lg">How do you start a custom chandelier?</h2></Reveal>
            <Reveal delay={0.12}><p className="lede" style={{ textAlign: "center" }}>Send your picture on WhatsApp. It arrives with your enquiry, and we reply with what is possible and a timeline.</p></Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="form-card" style={{ textAlign: "center" }}>
              <div className="cta-ctas">
                <MagneticButton href={elorContact.whatsappHref} variant="gold" external>Send on WhatsApp <span className="arr">→</span></MagneticButton>
                <a className="btn btn-ghost" href={`mailto:${site.email}?subject=Custom%20piece%20enquiry`}>Email a Reference</a>
                <MagneticButton href="/consultation" variant="ghost">Book a Consultation</MagneticButton>
              </div>
              <p className="form-note" style={{ textAlign: "center" }}>Prefer to talk? Call {elorContact.phone}, {site.hours}.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="wrap">
          <Reveal><h2 className="h-lg" style={{ textAlign: "center", marginBottom: 56 }}>What do people ask about custom chandeliers?</h2></Reveal>
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="faq-item" name="cust-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">
                    {f.q === "What does it cost?" ? (
                      <>There is no list price for custom work. We measure, design and give you a firm price before you commit. The first session is free. See the <Link href="/guides/chandelier-pricing-guide" style={linkStyle}>pricing guide</Link> for what moves the price.</>
                    ) : f.q === "How do I start?" ? (
                      <>Send a photo on WhatsApp or <Link href="/consultation" style={linkStyle}>book a consultation</Link>. A rough size and your ceiling type are enough to begin.</>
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

      <GuideLinks />

      <section className="cta-band">
        <div className="wrap-tight">
          <Reveal delay={0.06}><h2 className="h-lg">Ready to send your picture?</h2></Reveal>
          <Reveal delay={0.12}><p className="lede" style={{ textAlign: "center" }}>The light you pictured can be built. Send the reference. We will tell you what it takes to hang it in your home.</p></Reveal>
          <Reveal delay={0.16}>
            <div className="cta-ctas">
              <MagneticButton href={elorContact.whatsappHref} variant="gold" external>Send a Reference <span className="arr">→</span></MagneticButton>
              <MagneticButton href="/consultation" variant="ghost">Book a Consultation</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
