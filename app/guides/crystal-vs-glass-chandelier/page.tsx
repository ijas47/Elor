import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { guideDates } from "@/lib/guides";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { RelatedGuides } from "@/components/ui/RelatedGuides";

const TITLE = "Crystal vs Glass vs Acrylic Chandeliers: Which to Choose";
const META_TITLE = "Crystal vs Glass vs Acrylic Chandeliers";
const DESC =
  "How crystal, glass, acrylic and metal chandeliers differ in light, weight, cleaning and cost, and which suits an Indian home, a humid coast or a lobby.";
const PATH = "/guides/crystal-vs-glass-chandelier";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const HERO_IMAGE = "/images/guides/crystal-vs-glass-chandelier/crystal-chandelier-living-room.webp";
const HERO_ALT =
  "A rectangular crystal chandelier hanging in a double-height living room, catching warm light";
const BODY_IMAGE = "/images/guides/crystal-vs-glass-chandelier/glass-petal-chandelier-detail.webp";
const BODY_ALT =
  "Close-up of glowing glass petal drops hanging from a chandelier";

export const metadata: Metadata = {
  title: META_TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: META_TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 1600, height: 1066, alt: HERO_ALT }],
  },
};

const materials: { h: string; p: ReactNode }[] = [
  {
    h: "Lead crystal: the reference standard",
    p: "Crystal contains lead oxide (or a modern barium or zinc equivalent). That raises how strongly it bends light, which is what gives you the split, sparkling look nothing else reproduces. It is the heaviest option, the most expensive, and the one that rewards a room where it will actually be seen up close and lit properly. In a room with little natural light and only flat downlighting, most of what you paid for never shows.",
  },
  {
    h: "Hand-blown glass: character over sparkle",
    p: "Glass bends light less than crystal, so it glows rather than sparkles. What it offers instead is form: colour, organic shapes and visible hand-work that crystal's cut geometry cannot do. It is lighter than crystal, easier to clean, and it reads as contemporary where crystal reads as formal.",
  },
  {
    h: "Acrylic: light and shatter-safe",
    p: "A fraction of the weight and cost, and it does not shatter. It is genuinely the right answer for a child's room, a high ceiling that is hard to service, a rental, or a false ceiling that cannot take a slab anchor. It will not fool anyone standing under it, and it yellows over years under strong UV, so keep it away from a west-facing window.",
  },
  {
    h: "Metal and mixed media",
    p: (
      <>
        Brass, stainless, powder-coated steel and blackened iron, often with LED built in rather than a separate lamp. This is the lightest look of the four and the most durable. Where crystal is about the light it throws, metal is about the shape it draws in the air, which makes it the usual choice for a modern interior. Near the coast, the finish matters. That is covered in the{" "}
        <Link href="/guides/brass-chandelier">brass chandelier guide</Link> and the{" "}
        <Link href="/guides/coastal-lighting-kerala">coastal lighting guide</Link>.
      </>
    ),
  },
];

const faqs: { q: string; a: ReactNode; schema: string }[] = [
  {
    q: "What is the difference between a crystal and a glass chandelier?",
    a: "Crystal contains lead oxide or a barium or zinc equivalent that makes it bend light more, so it splits light into visible sparkle. Ordinary glass bends light far less and glows softly instead. Crystal is heavier and costs more. Glass offers colour, organic shapes and visible hand-work that cut crystal cannot.",
    schema: "Crystal contains lead oxide or a barium or zinc equivalent that makes it bend light more, so it splits light into visible sparkle. Ordinary glass bends light far less and glows softly instead. Crystal is heavier and costs more. Glass offers colour, organic shapes and visible hand-work that cut crystal cannot.",
  },
  {
    q: "Which chandelier material is best for a humid or coastal Kerala home?",
    a: "Crystal, glass, stainless steel and properly powder-coated metal. Avoid untreated brass, iron and mild steel within a few kilometres of the coast. Salt-laden air corrodes them within a couple of years. Sealed fittings and stainless fixings matter as much as the visible material.",
    schema: "Crystal, glass, stainless steel and properly powder-coated metal. Avoid untreated brass, iron and mild steel within a few kilometres of the coast. Salt-laden air corrodes them within a couple of years. Sealed fittings and stainless fixings matter as much as the visible material.",
  },
  {
    q: "Is acrylic a reasonable substitute for crystal?",
    a: "For weight, safety and budget, yes. For appearance, only at a distance. Acrylic is the sensible choice for a child's room, a hard-to-service height, or a false ceiling that cannot take a heavy anchor. It yellows over years under strong direct UV, so it is a poor choice beside a west-facing window.",
    schema: "For weight, safety and budget, yes. For appearance, only at a distance. Acrylic is the sensible choice for a child's room, a hard-to-service height, or a false ceiling that cannot take a heavy anchor. It yellows over years under strong direct UV, so it is a poor choice beside a west-facing window.",
  },
  {
    q: "Which material is easiest to clean?",
    a: "Metal and acrylic wipe down in place. Glass is straightforward. Crystal is the most demanding, because every facet shows dust and multi-tier pieces often need drops removed to clean properly. In a room with a ceiling fan running most of the year, plan on cleaning two or three times a year rather than annually.",
    schema: "Metal and acrylic wipe down in place. Glass is straightforward. Crystal is the most demanding, because every facet shows dust and multi-tier pieces often need drops removed to clean properly. In a room with a ceiling fan running most of the year, plan on cleaning two or three times a year rather than annually.",
  },
  {
    q: "Does crystal actually give more light than glass?",
    a: "Crystal does not add light. It changes how the light is spread. The same lamp behind crystal throws sharp points and patterns across walls and ceiling. Behind glass it produces a softer, more even wash. Choose crystal for drama and glass for ambience. The lumens are set by the lamp, not the material.",
    schema: "Crystal does not add light. It changes how the light is spread. The same lamp behind crystal throws sharp points and patterns across walls and ceiling. Behind glass it produces a softer, more even wash. Choose crystal for drama and glass for ambience. The lumens are set by the lamp, not the material.",
  },
  {
    q: "What do the different materials cost?",
    a: (
      <>
        At the same size, acrylic and metal sit at the lower end, glass in the middle, and crystal at the top. Current ready-collection bands, and how custom work is priced, are in the{" "}
        <Link href="/guides/chandelier-pricing-guide">pricing guide</Link>. Custom fabrication is quoted per design.
      </>
    ),
    schema: "At the same size, acrylic and metal sit at the lower end, glass in the middle, and crystal at the top. Current ready-collection bands, and how custom work is priced, are in the pricing guide. Custom fabrication is quoted per design.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  image: `${site.domain}${HERO_IMAGE}`,
  author: { "@type": "Organization", name: site.name, url: site.domain },
  publisher: {
    "@type": "Organization",
    name: site.name,
    logo: { "@type": "ImageObject", url: `${site.domain}/brand/logo-mark.svg` },
  },
  datePublished: "2026-08-20",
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

export default function MaterialsComparisonGuide() {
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
              { name: "Crystal vs Glass vs Acrylic", path: PATH },
            ])
          ),
        }}
      />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Guides", path: "/guides" }, { name: "Crystal vs Glass vs Acrylic", path: PATH }]} />
          <Reveal as="span"><span className="eyebrow">Buying Guide · Updated {UPDATED}</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              Crystal, glass, acrylic<br /><span className="serif-i">or metal?</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              Crystal sparkles and costs the most. Glass glows and shows more
              of the maker&rsquo;s hand. Acrylic is light, shatter-safe, and
              honest about being acrylic. Metal draws a shape rather than
              throwing light. The right choice depends on how the room is
              lit, how close anyone stands, and whether the ceiling can take
              the weight.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lede" style={{ marginTop: 16 }}>
              Elor Lighting designs custom pieces and lighting plans. Ready
              fittings in these materials are sold by our sister shop,{" "}
              <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights</a>.
              {" "}Design services are free*. *T&C apply.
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
          <Reveal><h2 className="h-lg">How do crystal, glass, acrylic and metal compare?</h2></Reveal>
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

          <Reveal delay={0.12}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>&nbsp;</th>
                    <th>Crystal</th>
                    <th>Hand-blown glass</th>
                    <th>Acrylic</th>
                    <th>Metal</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Light quality</td><td>Prismatic sparkle</td><td>Soft, even glow</td><td>Flat, diffused</td><td>Directional</td></tr>
                  <tr><td>Relative weight</td><td className="warn">Heaviest</td><td>Moderate</td><td>Lightest</td><td>Light to moderate</td></tr>
                  <tr><td>Relative cost</td><td className="warn">Highest</td><td>Mid to high</td><td>Lowest</td><td>Low to mid</td></tr>
                  <tr><td>Cleaning</td><td className="warn">Demanding</td><td>Straightforward</td><td>Wipe in place</td><td>Wipe in place</td></tr>
                  <tr><td>Coastal humidity</td><td>Good</td><td>Good</td><td>Good</td><td className="warn">Depends on finish</td></tr>
                  <tr><td>Breakage risk</td><td>High</td><td>High</td><td>None</td><td>None</td></tr>
                  <tr><td>Reads as</td><td>Formal, classical</td><td>Crafted, contemporary</td><td>Practical</td><td>Modern, architectural</td></tr>
                  <tr><td>Best for</td><td>Foyers, formal dining</td><td>Living, dining, stairwells</td><td>Children&rsquo;s rooms, high ceilings</td><td>Modern interiors, commercial</td></tr>
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="form-note" style={{ marginTop: 12 }}>
              Weight and cost are relative within a given size. A small
              crystal piece weighs less than a large metal one. See the{" "}
              <a href="/guides/chandelier-pricing-guide">pricing guide</a> for
              current price bands, and the{" "}
              <a href="/guides/false-ceiling-chandelier-weight">weight guide</a>{" "}
              for what your ceiling can carry.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What is each material actually for?</h2></Reveal>
        </div>
        <div className="wrap">
          <Stagger className="register">
            {materials.map((m) => (
              <StaggerItem key={m.h} className="register-row">
                <h3>{m.h}</h3>
                <p>{m.p}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">How do you decide in one pass?</h2></Reveal>
          <Reveal delay={0.12}>
            <ul className="check-list" style={{ marginTop: 28 }}>
              <li><span className="tick">✓</span>Will anyone stand within a few metres of it? If not, crystal&rsquo;s detail is largely wasted, and scale and silhouette matter more than material.</li>
              <li><span className="tick">✓</span>Is the room dimmable, or lit flat? Crystal needs a point source and some contrast to sparkle. Under even, daylight-colour downlights it looks inert.</li>
              <li><span className="tick">✓</span>Within a few kilometres of the coast? Rule out untreated brass, iron and mild steel before considering anything else.</li>
              <li><span className="tick">✓</span>Can the ceiling take the weight, and can anyone reach it to clean it? Both questions have killed more crystal specifications than budget has. The routine is in <Link href="/guides/how-to-clean-a-crystal-chandelier" style={{ color: "var(--gold)" }}>how to clean a crystal chandelier</Link>.</li>
              <li><span className="tick">✓</span>Formal room or modern one? Crystal and glass carry different moods, and mixing the mood with the interior is the mistake that no amount of quality fixes.</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><h2 className="h-lg" style={{ textAlign: "center", marginBottom: 56 }}>Questions, answered</h2></Reveal>
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="faq-item" name="materials-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides currentSlug="crystal-vs-glass-chandelier" />

      <section className="sec glow-top">
        <div className="wrap-tight" style={{ textAlign: "center" }}>
          <Reveal><h2 className="h-lg">Come and see the difference lit.</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ margin: "16px auto 0" }}>
              Crystal against glass is a five-second decision standing under
              both, and an almost impossible one from photographs. The Kannur
              store carries the full range. The Kozhikode and Kochi centres are
              opening soon. You can also browse ready pieces at{" "}
              <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights</a>.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="cta-ctas" style={{ marginTop: 30 }}>
              <MagneticButton href="/stores" variant="gold">Visit a Store <span className="arr">→</span></MagneticButton>
              <MagneticButton href="/guides/coastal-lighting-kerala" variant="ghost">Coastal & Humidity Guide</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
