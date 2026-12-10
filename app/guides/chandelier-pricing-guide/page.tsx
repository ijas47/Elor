import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { elorContact } from "@/lib/brands";
import { guideDates } from "@/lib/guides";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { RelatedGuides } from "@/components/ui/RelatedGuides";

const H1 = "Chandelier price in India: what ready and custom pieces cost";
const META_TITLE = "Chandelier Price in India: Ready and Custom Costs";
const DESC =
  "Chandelier price in India: ready pieces cost ₹3,000 to ₹70,000+ by size. Custom chandeliers get a firm price per design. See what moves the cost.";
const PATH = "/guides/chandelier-pricing-guide";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const HERO_IMAGE = "/images/guides/chandelier-pricing-guide/custom-statement-chandelier.webp";
const HERO_ALT =
  "A large custom chandelier of dark hanging shards in a double-height lobby";
const BODY_IMAGE = "/images/guides/chandelier-pricing-guide/dining-chandelier.webp";
const BODY_ALT =
  "A brass chandelier hanging over a dining table in a modern apartment";
const link = { color: "var(--gold)" } as const;

export const metadata: Metadata = {
  title: META_TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: META_TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 1024, height: 640, alt: HERO_ALT }],
  },
};

const priceBands = [
  ["Accent and wall pieces", "₹3,000 to ₹15,000", "Reading lights, wall sconces and smaller accent fittings", "Bedrooms, passages, beside a mirror or bed"],
  ["Statement chandeliers", "₹20,000 to ₹50,000", "Mid-size dining and living-room chandeliers", "Over a dining table or in a living room"],
  ["Large and duplex statement pieces", "₹45,000 to ₹70,000+", "Double-height cascades and large centrepieces", "Stairwells, lobbies and duplex ceilings"],
  ["Custom chandelier", "Quoted per design", "Any size, drop or material, built for your ceiling", "Anywhere a ready size does not fit"],
];

const materialCosts = [
  ["Crystal", "Highest", "Heaviest option, and hand-set crystal takes the longest to build"],
  ["Hand-blown glass", "Mid to high", "Each piece is made by hand"],
  ["Metal (including brass)", "Low to mid", "The finish matters, and near the coast it has to suit salt air"],
  ["Acrylic", "Lowest", "A fraction of the weight, and it does not shatter"],
];

const faqs: { q: string; a: ReactNode; schema: string }[] = [
  {
    q: "Why do two similar chandeliers cost so different?",
    a: "Usually it is size, material or build. One may be crystal and the other glass. One may have more tiers or hand-set parts. A longer drop or a larger diameter also adds cost, even when the two look alike in a photo.",
    schema: "Usually it is size, material or build. One may be crystal and the other glass. One may have more tiers or hand-set parts. A longer drop or a larger diameter also adds cost, even when the two look alike in a photo.",
  },
  {
    q: "Is the ready-collection price the final price?",
    a: "Yes, for ready pieces bought as shown. Delivery is quoted separately based on your location. We install custom lights and give installation support for everything else.",
    schema: "Yes, for ready pieces bought as shown. Delivery is quoted separately based on your location. We install custom lights and give installation support for everything else.",
  },
  {
    q: "How much does a custom chandelier add over a ready piece?",
    a: "It depends on the design. There is no fixed multiplier. A custom piece can cost about the same as a large ready piece, or a lot more, depending on material and complexity. You get a firm number before you commit, not an estimate.",
    schema: "It depends on the design. There is no fixed multiplier. A custom piece can cost about the same as a large ready piece, or a lot more, depending on material and complexity. You get a firm number before you commit, not an estimate.",
  },
  {
    q: "Do you charge for the design itself?",
    a: "Design services are free*. You get a firm price before you commit, and you only pay once you approve the design.",
    schema: "Design services are free*. You get a firm price before you commit, and you only pay once you approve the design.",
  },
  {
    q: "Is installation included in the quote?",
    a: "We install custom lights and give installation support for everything else. This is set with the quote, so you know what is covered before you order.",
    schema: "We install custom lights and give installation support for everything else. This is set with the quote, so you know what is covered before you order.",
  },
  {
    q: "Do prices differ between Kannur, Kochi and Kozhikode?",
    a: "Product pricing is the same at the open store in Kannur, and for pan-India delivery. The Kochi and Kozhikode stores are opening soon. Installation support for ready pieces can vary with site access and distance from the nearest store.",
    schema: "Product pricing is the same at the open store in Kannur, and for pan-India delivery. The Kochi and Kozhikode stores are opening soon. Installation support for ready pieces can vary with site access and distance from the nearest store.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: H1,
  description: DESC,
  image: `${site.domain}${HERO_IMAGE}`,
  author: { "@type": "Organization", name: site.name, url: site.domain },
  publisher: {
    "@type": "Organization",
    name: site.name,
    logo: { "@type": "ImageObject", url: `${site.domain}/brand/logo-mark.svg` },
  },
  datePublished: "2026-08-19",
  dateModified: MODIFIED,
  mainEntityOfPage: `${site.domain}${PATH}`,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.schema },
  })),
};

function Celestial({ children = "Celestial Lights" }: { children?: ReactNode }) {
  return (
    <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">{children}</a>
  );
}

export default function ChandelierPricingGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Guides", path: "/guides" },
              { name: "Chandelier Pricing Guide", path: PATH },
            ])
          ),
        }}
      />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Guides", path: "/guides" }, { name: "Chandelier Pricing Guide", path: PATH }]} />
          <Reveal as="span"><span className="eyebrow">Pricing Guide · Updated {UPDATED}</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>{H1}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              Ready chandeliers at Celestial Lights cost ₹3,000 to ₹15,000 for
              accent pieces, ₹20,000 to ₹50,000 for statement chandeliers, and
              ₹45,000 to ₹70,000+ for large or duplex pieces. A custom
              chandelier has no list price. Elor measures the space and gives a
              firm price per design before you commit. Size, material and
              ceiling height move the price most.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p style={{ marginTop: 20 }}><strong>TL;DR</strong></p>
            <ul className="check-list" style={{ marginTop: 8, marginBottom: 0 }}>
              <li><span className="tick">✓</span><span><strong>Ready pieces:</strong> ₹3,000 to ₹15,000 (accent), ₹20,000 to ₹50,000 (statement), ₹45,000 to ₹70,000+ (large and duplex).</span></li>
              <li><span className="tick">✓</span><span><strong>Custom pieces:</strong> quoted per design, with a firm price before you pay anything.</span></li>
              <li><span className="tick">✓</span><span><strong>What moves the price:</strong> size and drop, material, and your ceiling (height, false ceiling, fan).</span></li>
            </ul>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lede" style={{ marginTop: 20 }}>
              Elor Lighting is the design shop. We plan lighting and make
              custom chandeliers. Ready lights are sold by our sister shop,{" "}
              <Celestial />. We design for homes anywhere in India. You can
              visit Celestial in Kannur, Kerala. The Kozhikode (Calicut) and
              Kochi centres are opening soon.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="lede" style={{ marginTop: 16 }}>
              This guide shows the price bands, what pushes a chandelier to the
              top of its band, and how to get a firm number.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <figure>
            <div
              style={{
                position: "relative",
                aspectRatio: "16 / 10",
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              <Image
                src={HERO_IMAGE}
                alt={HERO_ALT}
                fill
                priority
                sizes="(max-width: 760px) 100vw, 760px"
              />
            </div>
          </figure>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What does a chandelier cost in India?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              A ready chandelier costs ₹3,000 to ₹70,000+, depending mostly on
              its size. These are the current Celestial Lights ready-collection
              bands.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Price band</th>
                    <th>What it covers</th>
                    <th>Where it usually goes</th>
                  </tr>
                </thead>
                <tbody>
                  {priceBands.map((r) => (
                    <tr key={r[0]}>
                      <td>{r[0]}</td>
                      <td>{r[1]}</td>
                      <td>{r[2]}</td>
                      <td>{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 20 }}>
              The statement band is the size most homes actually need. The two
              top bands overlap. A big ready statement piece can cost more than
              a smaller duplex piece.
            </p>
          </Reveal>
          <figure style={{ marginTop: 28 }}>
            <div
              style={{
                position: "relative",
                aspectRatio: "4 / 3",
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              <Image
                src={BODY_IMAGE}
                alt={BODY_ALT}
                fill
                sizes="(max-width: 760px) 100vw, 760px"
              />
            </div>
          </figure>
          <p className="form-note" style={{ marginTop: 16 }}>
            Ready pieces ship faster than a custom piece, because nothing has
            to be designed or built first. You can see the range at{" "}
            <Celestial />. These bands are also published as a plain-text file
            at <a href="/pricing.md">/pricing.md</a>, so other tools can read
            them without loading this page.
          </p>
          <p className="form-note" style={{ marginTop: 8 }}>
            One honest limit: this is a guide, not a shop. It does not list
            every model and its price. For that, browse the range or ask us.
          </p>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">How does material change the price?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Crystal costs the most. Acrylic costs the least. Glass and metal
              sit in between. Here is how they compare at the same size.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Relative cost</th>
                    <th>Why</th>
                  </tr>
                </thead>
                <tbody>
                  {materialCosts.map((r) => (
                    <tr key={r[0]}>
                      <td>{r[0]}</td>
                      <td>{r[1]}</td>
                      <td>{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 20 }}>
              Cost here is relative within one size. A small crystal piece can
              cost less than a large metal one.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              Two more things matter. Is the material already in stock, or does
              it have to be sourced for your piece? Sourcing adds cost. And how
              much handwork does it need? More layers and more hand-set parts
              mean more hours.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              The full comparison of light, weight and cleaning is in our{" "}
              <Link href="/guides/crystal-vs-glass-chandelier" style={link}>crystal vs glass chandelier guide</Link>.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <strong>A Kerala note:</strong> in coastal towns like Kannur,
              Kozhikode and Kochi, untreated brass pits in salt air. The finish
              is chosen for the room first. Read more in the{" "}
              <Link href="/guides/brass-chandelier" style={link}>brass chandelier guide</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">How does size change the price?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Size is the biggest driver of price. A 24-inch flush mount and an
              8-foot duplex cascade are different jobs, not two sizes of the
              same job.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              Bigger pieces need more material, more parts and a stronger
              fixing. A long drop for a double-height void costs more than a
              short drop for a flat ceiling.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              Size it before you price it. A simple rule: add the room&apos;s
              length and width in feet, and read the total as inches of
              diameter. A 15 ft by 12 ft room takes a piece about 27 inches
              across. Our{" "}
              <Link href="/guides/chandelier-size-calculator" style={link}>chandelier size calculator</Link>{" "}
              gives a starting diameter, drop and hanging height for your room.
              For living rooms, see{" "}
              <Link href="/guides/chandelier-for-living-room" style={link}>how to choose a living room chandelier</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What does a custom chandelier cost?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              A custom chandelier is quoted per design, so there is no price
              list. No two pieces are the same.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              Drop, diameter, material and how hard the piece is to build all
              move the number. A single-tier ring costs less to build than a
              multi-layer cascade with hand-set crystal or custom metalwork.
              Complexity takes time, and time is cost.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>Here is how we price it:</p>
            <ol style={{ marginTop: 12, paddingLeft: 22, lineHeight: 1.7 }}>
              <li>We measure your ceiling height, drop, diameter and mounting.</li>
              <li>We turn your photo, render or sketch into a design you can build.</li>
              <li>We give you a firm price before you commit.</li>
              <li>You pay only once you approve the design.</li>
            </ol>
            <p className="lede" style={{ marginTop: 16 }}>
              There is no fixed multiplier over a ready piece. A custom piece
              can cost about the same as a large ready piece, or a lot more.
              The drawback is time: a ready piece ships faster. If a ready size
              already fits your room, buy it ready. See{" "}
              <Link href="/customisation" style={link}>custom chandeliers</Link>{" "}
              for how a piece is made, and{" "}
              <Link href="/guides/how-to-choose-a-custom-chandelier" style={link}>how to choose a custom chandelier</Link>{" "}
              for the questions to answer first.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What else adds to the cost?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Your ceiling can add cost that the price tag does not show.
              Check these before you buy.
            </p>
            <ul className="check-list" style={{ marginTop: 16, marginBottom: 0 }}>
              <li><span className="tick">✓</span><span><strong>Installation.</strong> We install custom lights and give installation support for everything else. For ready fittings, ceiling height, mounting and site access shape that support.</span></li>
              <li><span className="tick">✓</span><span><strong>False ceiling work.</strong> A gypsum or POP false ceiling cannot carry a chandelier on its own. Anything past a few kilograms must be anchored into the RCC slab above. That anchor has to go in before the false ceiling closes. Adding it later means opening the ceiling.</span></li>
              <li><span className="tick">✓</span><span><strong>Ceiling fan clearance.</strong> With a 1200 mm fan, keep the chandelier&apos;s centre at least 1.65 m from the fan&apos;s centre. A fan and a chandelier need separate circuits, because a fan regulator is not a dimmer. See <Link href="/guides/chandelier-with-ceiling-fan" style={link}>chandelier with a ceiling fan</Link>.</span></li>
              <li><span className="tick">✓</span><span><strong>Delivery.</strong> Delivery for ready pieces is quoted separately, based on your location.</span></li>
            </ul>
            <p className="lede" style={{ marginTop: 16 }}>
              These are confirmed at a consultation, not guessed from a photo.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">How do you get a firm price?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Send us a photo of the space, or visit the store. You get a firm
              number before you commit.
            </p>
            <ul className="check-list" style={{ marginTop: 16, marginBottom: 0 }}>
              <li><span className="tick">✓</span><span><strong>For a custom piece:</strong> <Link href="/consultation" style={link}>book a consultation</Link> or WhatsApp a photo to {elorContact.whatsapp}. The first session is free.</span></li>
              <li><span className="tick">✓</span><span><strong>For a ready piece:</strong> buy from <Celestial /> at wholesale best rates. Have a quote from another shop? We can match any quote.</span></li>
              <li><span className="tick">✓</span><span><strong>In person:</strong> visit Celestial Lights at Philips Building, Kannur, Kerala 670005, Mon-Sat 9:30 AM to 8:30 PM. See the <Link href="/stores/kannur" style={link}>Kannur store page</Link>. The Kozhikode and Kochi stores are opening soon.</span></li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><h2 className="h-lg" style={{ textAlign: "center", marginBottom: 56 }}>FAQ</h2></Reveal>
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="faq-item" name="pricing-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides currentSlug="chandelier-pricing-guide" />

      <section className="sec glow-top">
        <div className="wrap-tight" style={{ textAlign: "center" }}>
          <Reveal><h2 className="h-lg">Ready to get a firm price?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ margin: "16px auto 0" }}>
              The first session is free. Visit Celestial Lights in Kannur
              (Philips Building, 670005), or <Link href="/consultation">book a consultation</Link>.
              The Calicut and Kochi centres are opening soon.
              To buy a ready piece, go to{" "}
              <Celestial />.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="cta-ctas" style={{ marginTop: 30 }}>
              <MagneticButton href="/consultation" variant="gold">Book a Consultation <span className="arr">→</span></MagneticButton>
              <MagneticButton href="/stores" variant="ghost">Find a Store</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
