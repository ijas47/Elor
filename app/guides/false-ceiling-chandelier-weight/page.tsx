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

const TITLE = "Can a False Ceiling Hold a Chandelier? Load Limit";
const META_TITLE = "Can a False Ceiling Hold a Chandelier? Load Limit";
const DESC =
  "No. POP carries no load and gypsum only a few kg at a joint, while a mid-size crystal chandelier weighs 15 to 30 kg. Anchor it in the RCC slab. Here is how.";
const PATH = "/guides/false-ceiling-chandelier-weight";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const rowHeadStyle = {
  padding: "14px 18px",
  borderBottom: "1px solid var(--line)",
  verticalAlign: "top",
  textAlign: "left",
  fontSize: 14,
  letterSpacing: 0,
  textTransform: "none",
  fontWeight: 500,
  color: "var(--text)",
} as const;
const HERO_IMAGE = "/images/guides/false-ceiling-chandelier-weight/double-height-crystal-chandelier.webp";
const HERO_ALT =
  "A rectangular crystal chandelier hanging in a double-height living room, with a warm cove along the curtains";
const BODY_IMAGE = "/images/guides/false-ceiling-chandelier-weight/chandelier-from-recessed-ceiling-tray.webp";
const BODY_ALT =
  "A custom crystal chandelier hanging from a recessed ceiling tray in a double-height living room, seen from the upper gallery";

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

const steps: { h: string; p: string; extra?: ReactNode }[] = [
  {
    h: "1. Decide the fixture before the ceiling closes",
    p: "This is the whole guide in one line. The anchor has to go into the structural slab, and the slab is only reachable while the false ceiling is open. Choosing the chandelier at the end of a fit-out is what turns a simple hook into a demolition job.",
    extra: (
      <>
        If you still need a diameter and drop, use the{" "}
        <Link href="/guides/chandelier-size-calculator">chandelier size calculator</Link> as a starting range.
      </>
    ),
  },
  {
    h: "2. Anchor into the RCC slab, never the framework",
    p: "A through-bolt, expansion anchor or chemical anchor set into the concrete slab above, sized with a safe working load of at least four times the fixture weight. The GI framework holding a gypsum ceiling is designed to carry boards, not point loads.",
  },
  {
    h: "3. Bring the rod or chain down through the ceiling",
    p: "The false ceiling is cut around the drop rod and finished with a plate or recess. The ceiling carries none of the weight. It only hides the anchor. Done properly this is invisible. Done as an afterthought, it cracks the board around the opening.",
  },
  {
    h: "4. Run the circuit at the same time",
    p: "Conduit for a separately switched, correctly dimmed circuit goes in with the anchor. Chasing wiring through a finished gypsum ceiling later means opening it, rewiring, reboarding and repainting.",
  },
];

const faqs = [
  {
    q: "How much weight can a false ceiling hold?",
    a: "Very little. Treat a POP ceiling as zero load. A gypsum ceiling takes a few kg, and only at a properly supported framing intersection. That is enough for a downlight or a small pendant, nothing with mass. Anything heavier goes into the RCC slab, on an anchor rated for at least four times the fixture weight. A 30 kg chandelier means 120 kg or more.",
  },
  {
    q: "How much weight can a gypsum false ceiling hold?",
    a: "Only a few kilograms, and only at a properly supported framing intersection, enough for a light fitting or a small pendant. A gypsum ceiling's GI framework is engineered to carry the boards themselves plus a modest service load, not a concentrated point load. Anything heavier goes into the slab above.",
  },
  {
    q: "Can a POP ceiling hold a chandelier?",
    a: "No. Treat a POP ceiling as zero load. It should not be relied on at all. Plaster of Paris is brittle and fails suddenly rather than sagging as a warning. Treat a POP ceiling as a finish, not a structure.",
  },
  {
    q: "How much does a chandelier actually weigh?",
    a: "A small pendant is 2 to 5 kg. A mid-size crystal chandelier is typically 15 to 30 kg. Large multi-tier pieces run 40 to 80 kg, and grand foyer cascades can pass 100 kg. Only the smallest of those is anywhere near what a false ceiling can carry.",
  },
  {
    q: "My false ceiling is already finished. What now?",
    a: "It is still solvable. We locate the slab above, open a small section at the mounting point, set a proper anchor, and make good the ceiling around the drop. More work than doing it upfront, but far cheaper than a fixture coming down.",
  },
  {
    q: "Can I use the existing ceiling fan hook?",
    a: "Only if the fixture is lighter than a fan and the hook is genuinely set into the slab. Fan hooks are rated for a fan's weight plus its vibration, and most chandeliers are heavier. We check the hook and its anchorage rather than assuming.",
  },
  {
    q: "What safety factor should the anchor be rated for?",
    a: "At least four times the fixture's weight as a safe working load. A 30 kg chandelier means anchorage rated for 120 kg or more. Overhead fixtures carry a real consequence if they fail, so the margin is not the place to economise.",
  },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to hang a chandelier below a false ceiling",
  description: DESC,
  step: steps.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.h,
    text: s.p,
  })),
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: META_TITLE,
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
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FalseCeilingGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Guides", path: "/guides" },
              { name: "False Ceilings & Chandelier Weight", path: PATH },
            ])
          ),
        }}
      />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Guides", path: "/guides" }, { name: "False Ceilings & Chandelier Weight", path: PATH }]} />
          <Reveal as="span"><span className="eyebrow">Technical · Updated {UPDATED}</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              What a false ceiling<br /><span className="serif-i">can actually hold.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              No. A gypsum or POP false ceiling cannot hold a chandelier. Treat
              POP as zero load. Gypsum takes only a few kg, and only at a
              framing intersection. Every chandelier has to be anchored into the
              RCC slab above, ideally before the ceiling closes. If the ceiling
              is already finished, the ceiling can still be opened at the
              mounting point.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lede" style={{ marginTop: 16 }}>
              That is why this is a decision for the start of a fit-out, not
              the end.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="lede" style={{ marginTop: 16 }}>
              Gypsum ceiling load capacity and POP ceiling weight capacity, in short:
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th scope="col">Ceiling</th>
                    <th scope="col">What it can carry</th>
                    <th scope="col">Where the chandelier anchor goes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={rowHeadStyle}>POP</th>
                    <td>Treat as zero load</td>
                    <td>The RCC slab</td>
                  </tr>
                  <tr>
                    <th scope="row" style={rowHeadStyle}>Gypsum board</th>
                    <td>A few kg, only at a properly supported framing intersection</td>
                    <td>The RCC slab for anything heavier</td>
                  </tr>
                  <tr>
                    <th scope="row" style={rowHeadStyle}>RCC slab</th>
                    <td>The anchor point</td>
                    <td>Here. Rate the anchor for at least four times the fixture weight.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="lede" style={{ marginTop: 16 }}>
              For how to hang a chandelier on a false ceiling, see the{" "}
              <a href="#what-should-you-do-before-the-ceiling-closes">four steps below</a>.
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
          <Reveal><h2 className="h-lg">What can each ceiling type carry?</h2></Reveal>
          <Reveal delay={0.12}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Ceiling</th>
                    <th>Realistic point load</th>
                    <th>Suitable for</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>POP on frame</td>
                    <td className="warn">Treat as zero</td>
                    <td>Finish only. Brittle, and fails without warning.</td>
                  </tr>
                  <tr>
                    <td>Gypsum board on GI frame</td>
                    <td>A few kg at a framing intersection</td>
                    <td>Downlights, small pendants, nothing with mass.</td>
                  </tr>
                  <tr>
                    <td>Grid / modular ceiling</td>
                    <td className="warn">Treat as zero</td>
                    <td>Tiles lift out. Never a mounting surface.</td>
                  </tr>
                  <tr>
                    <td>RCC slab, anchored</td>
                    <td>Set by the anchor, not the slab</td>
                    <td>Everything. Rate the anchor at four times fixture weight.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lede" style={{ marginTop: 16 }}>
              The ceiling plan around the fitting is covered in{" "}
              <Link href="/guides/ceiling-and-lighting-design">false ceiling lighting design</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What do fixtures typically weigh?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              These are typical ranges, not a catalogue and not a list of what
              is in stock. Only the first row is anywhere near what a false
              ceiling can take on its own.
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

          <Reveal delay={0.12}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Fixture</th>
                    <th>Typical weight</th>
                    <th>Anchor rated for</th>
                    <th>Needs the slab?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Single pendant</td><td>2 to 5 kg</td><td>20 kg</td><td>Usually not</td></tr>
                  <tr><td>Cluster / ring pendant</td><td>8 to 15 kg</td><td>60 kg</td><td className="warn">Yes</td></tr>
                  <tr><td>Mid-size crystal chandelier</td><td>15 to 30 kg</td><td>120 kg</td><td className="warn">Yes</td></tr>
                  <tr><td>Large multi-tier</td><td>40 to 80 kg</td><td>320 kg</td><td className="warn">Yes</td></tr>
                  <tr><td>Foyer cascade</td><td>100 kg+</td><td>400 kg+</td><td className="warn">Yes, engineered</td></tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg" id="what-should-you-do-before-the-ceiling-closes">What should you do before the ceiling closes?</h2></Reveal>
        </div>
        <div className="wrap">
          <Stagger className="register">
            {steps.map((s) => (
              <StaggerItem key={s.h} className="register-row">
                <h3>{s.h}</h3>
                <p>{s.p}</p>
                {s.extra ? <p>{s.extra}</p> : null}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What if the false ceiling is already finished?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              It is still solvable. We locate the slab above, open a small
              section at the mounting point, set a proper anchor, and make good
              the ceiling around the drop. More work than doing it upfront, but
              far cheaper than a fixture coming down.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">How do you get the fitting and the plan right?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Elor Lighting designs the lighting plan and the custom pieces.
              Ready lights are sold by{" "}
              <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights, our sister store</a>.
              {" "}Design services are free*.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lede" style={{ marginTop: 16 }}>
              <Link href="/consultation">Book a consultation</Link> if you want
              the anchor and the circuit specified before the boards go up, or
              if the ceiling is already finished and you need it opened safely.
              If a ready fitting is the right size and weight, buy it from Celestial Lights.
              {" "}If the piece has to be made to measure, start on{" "}
              <Link href="/customisation">customisation</Link>.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 16 }}>
              If the room also has a fan, hang the two on separate points. The
              layouts are in{" "}
              <Link href="/guides/chandelier-with-ceiling-fan">chandelier with a ceiling fan</Link>.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="cta-ctas" style={{ justifyContent: "flex-start", marginTop: 28 }}>
              <MagneticButton href="/consultation" variant="gold">Book a Consultation <span className="arr">→</span></MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><h2 className="h-lg" style={{ textAlign: "center", marginBottom: 56 }}>Questions, answered</h2></Reveal>
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="faq-item" name="false-ceiling-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides currentSlug="false-ceiling-chandelier-weight" />

      <section className="sec glow-top">
        <div className="wrap-tight" style={{ textAlign: "center" }}>
          <Reveal><h2 className="h-lg">Still at the ceiling stage? Good.</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ margin: "16px auto 0" }}>
              Tell us what you are planning and we will specify the anchor and
              the circuit before the boards go up. If the ceiling is already
              finished, we work with that too.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="cta-ctas" style={{ marginTop: 30 }}>
              <MagneticButton href="/consultation" variant="gold">Book a Consultation <span className="arr">→</span></MagneticButton>
              <MagneticButton href="/guides/chandelier-size-calculator" variant="ghost">Size Calculator</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
