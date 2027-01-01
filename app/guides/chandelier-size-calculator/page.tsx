import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { guideDates } from "@/lib/guides";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ChandelierCalculator } from "@/components/ui/ChandelierCalculator";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { RelatedGuides } from "@/components/ui/RelatedGuides";

const TITLE = "Chandelier Size Calculator for Indian Rooms";
const DESC =
  "Chandelier size calculator for Indian rooms: enter the room to get a diameter, drop and hanging height, with ceiling fan clearance.";
const PATH = "/guides/chandelier-size-calculator";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const HERO_IMAGE = "/images/guides/chandelier-size-calculator/double-height-living-room-chandelier.webp";
const HERO_ALT =
  "A rectangular crystal chandelier sized to a double-height living room, with a warm cove along the curtains";
const BODY_IMAGE = "/images/guides/chandelier-size-calculator/dining-chandelier-scale.webp";
const BODY_ALT =
  "A brass chandelier hanging over a dining table in a modern apartment, sized to the table rather than the whole room";
const DIAGRAM = "/images/guides/chandelier-size-calculator/chandelier-dining-table-height.svg";
const DIAGRAM_ALT =
  "A chandelier over a dining table with a gap of 75 to 90 cm between the bottom of the light and the tabletop";
const CASCADE_IMAGE = "/images/guides/chandelier-size-calculator/cascade-chandelier-amber-glass.webp";
const CASCADE_ALT =
  "A nine-light cascade chandelier with amber glass shades hanging from a round brass-coloured ceiling plate";

const OG_IMAGE = { url: HERO_IMAGE, width: 1600, height: 1066, alt: HERO_ALT };

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [OG_IMAGE],
  },
};

const rules = [
  {
    h: "Width: add the room's length and width",
    p: "The calculator adds the room's length and width in metres and multiplies the total by 10 to get a width in cm. It then gives a range of 10% either side. For a 15 ft x 12 ft room, the calculator gives a chandelier 75 to 90 cm across. It works because it sizes the light to the floor, not to a photo in a catalogue.",
    extra:
      "A rougher shortcut: add the length and width in feet and read the total as inches. It comes out a little smaller than the calculator, so use it only as a quick check.",
  },
  {
    h: "Over a dining table, size it to the table",
    p: "Use half to two-thirds of the table's short side. A 1 m wide table takes a 50 to 65 cm chandelier. Sized to the room instead, it hangs past the table's edges and gets in the way when people reach across.",
  },
  {
    h: "Drop: 2.5 to 3 inches of chandelier height per foot of ceiling",
    p: "A 10 ft ceiling carries 25 to 30 inches of chandelier, about 65 to 75 cm. Cascade pieces made for a double-height void are the exception. Those are measured to the real height between floors.",
  },
  {
    h: "Bottom of the chandelier: 2.1 m above the floor, at least",
    p: "That goes for anywhere people walk. Over a dining table the rule changes: 75 to 90 cm above the tabletop, so people can still see each other across the table.",
  },
];

const feetChart = [
  ["10 x 10 ft", "55 to 65 cm"],
  ["12 x 10 ft", "60 to 75 cm"],
  ["12 x 12 ft", "65 to 80 cm"],
  ["14 x 12 ft", "70 to 85 cm"],
  ["15 x 12 ft", "75 to 90 cm"],
  ["16 x 14 ft", "80 to 100 cm"],
  ["18 x 14 ft", "90 to 105 cm"],
  ["20 x 15 ft", "95 to 115 cm"],
];

const faqs = [
  {
    q: "What size chandelier do I need for a 15 by 12 foot room?",
    a: "Around 75 to 90 cm wide. For a 4.5 m x 3.6 m room, the calculator gives 75 to 90 cm.",
  },
  {
    q: "What size chandelier for a 12 x 12 room?",
    a: "About 65 to 80 cm wide. 12 plus 12 is 24, and for a 12 x 12 ft room the calculator gives 65 to 80 cm.",
  },
  {
    q: "How high should a chandelier hang above a dining table?",
    a: "75 to 90 cm above the tabletop. People can still see each other across the table, and the light stays close enough to fall on the table.",
  },
  {
    q: "How low should a chandelier hang in a room with a ceiling fan?",
    a: "It should not hang in the fan's path at all. Keep the chandelier's centre at least the fan's blade radius plus 600 mm plus the chandelier's own radius away from the fan's centre. For a 1200 mm fan and a 70 cm chandelier, that is about 1.55 m.",
  },
  {
    q: "Can I hang a chandelier from a gypsum or POP false ceiling?",
    a: "Not on its own. A false ceiling carries its own weight and light fittings of a few kilograms. Anything heavier must be anchored into the RCC slab above, and that anchor has to go in before the false ceiling is closed.",
  },
  {
    q: "Does the calculator work for double-height voids and stairwells?",
    a: "Use it as a starting point only. In a void, the drop is set by the height between floors and by where people see the piece from, often a landing or a mezzanine. We measure those on site.",
  },
  {
    q: "Is it better to go slightly larger or slightly smaller?",
    a: "Slightly larger, within the clearance limits. Going too small is a common mistake we correct. A light that looked big in a showroom can look like a small pendant once it is up in a real room.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${site.domain}${PATH}#article`,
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
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.domain}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${site.domain}/guides` },
        { "@type": "ListItem", position: 3, name: "Chandelier size calculator", item: `${site.domain}${PATH}` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const captionStyle = { marginTop: 10, fontSize: 14, textAlign: "center" as const };

export default function SizeCalculatorGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Guides", path: "/guides" }, { name: "Chandelier Size Calculator", path: PATH }]} />
          <Reveal as="span"><span className="eyebrow">Technical · Updated {UPDATED}</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              Chandelier size calculator<br /><span className="serif-i">for Indian rooms.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              Add your room&apos;s length and width in feet. A 15 x 12 ft room adds up to 27, and the
              calculator gives a chandelier width of 75 to 90 cm. Over a dining table, size it to the
              table instead: half to two-thirds of the table&apos;s width. Then use the calculator below
              for drop and height.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="lede" style={{ marginTop: 16 }}>
              This calculator gives a starting width, drop and hanging height from standard rules. It is
              a starting point, and a final size needs a site visit. Check the ceiling fan clearance and
              whether the false ceiling can take the weight. Elor measures on site before making a custom
              piece. If a ready size fits, buy it from{" "}
              <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights</a>. Design services are free*.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal><ChandelierCalculator /></Reveal>
          <Reveal delay={0.08}>
            <p className="form-note" style={{ marginTop: 14 }}>
              Nothing is sent anywhere. This runs entirely in your browser.
              Treat the output as a starting range, not a specification: voids,
              stairwells and sloped ceilings all change the answer, which is why
              we measure on site before fabricating anything. The full false-ceiling
              sequence is in the{" "}
              <a href="/guides/false-ceiling-chandelier-weight">false-ceiling chandelier weight guide</a>.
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

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What are the four rules it uses?</h2></Reveal>
        </div>
        <div className="wrap">
          <Stagger className="register">
            {rules.map((r) => (
              <StaggerItem key={r.h} className="register-row">
                <h3>{r.h}</h3>
                <p>{r.p}</p>
                {r.extra && <p style={{ marginTop: 10 }}>{r.extra}</p>}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div className="wrap-tight">
          <Reveal>
            <figure style={{ margin: "36px 0 0" }}>
              <Image src={DIAGRAM} alt={DIAGRAM_ALT} width={1200} height={700} unoptimized style={{ width: "100%", height: "auto", display: "block", borderRadius: 18 }} />
              <figcaption className="form-note" style={captionStyle}>
                Over a dining table, hang the bottom of the chandelier 75 to 90 cm above the tabletop.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What size chandelier do I need, in feet and cm?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Find your room size in feet. The calculator width is the same range the calculator above
              gives for that room: the length plus the width in metres, times 10 cm, with 10% either
              side, rounded to the nearest 5 cm.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Room size (feet)</th>
                    <th>Calculator width (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {feetChart.map(([room, width]) => (
                    <tr key={room}><td>{room}</td><td>{width}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 16 }}>
              These are starting sizes for a room with nothing else deciding the size. Over a dining
              table, the table decides instead. For help choosing a style, see{" "}
              <Link href="/guides/chandelier-for-living-room">chandelier for a living room</Link>.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <figure style={{ margin: "36px auto 0", maxWidth: 560 }}>
              <Image src={CASCADE_IMAGE} alt={CASCADE_ALT} width={1024} height={1360} sizes="(max-width: 600px) 100vw, 560px" style={{ width: "100%", height: "auto", display: "block", borderRadius: 18 }} />
              <figcaption className="form-note" style={captionStyle}>
                A cascade chandelier with amber glass shades. Pieces like this are sized to the drop they fill.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What size does a typical Indian room need?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Common Indian room sizes in metres, with the width the calculator gives and the space you
              need from a 1200 mm ceiling fan.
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
                    <th>Room</th>
                    <th>Width</th>
                    <th>Drop at 3 m ceiling</th>
                    <th>Clear of a 1200 mm fan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>3.0 x 3.0 m bedroom</td><td>55 to 65 cm</td><td>60 to 75 cm</td><td>1.53 m</td></tr>
                  <tr><td>3.6 x 3.0 m dining</td><td>60 to 75 cm</td><td>60 to 75 cm</td><td>1.56 m</td></tr>
                  <tr><td>4.5 x 3.6 m living</td><td>75 to 90 cm</td><td>60 to 75 cm</td><td>1.65 m</td></tr>
                  <tr><td>6.0 x 4.5 m hall</td><td>95 to 115 cm</td><td>60 to 75 cm</td><td>1.78 m</td></tr>
                  <tr><td>Double-height foyer</td><td className="warn">Measured on site</td><td className="warn">Set by the void</td><td>Usually no fan</td></tr>
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="form-note" style={{ marginTop: 12 }}>
              Fan space is centre to centre, using the top of the width range in each row. For the light
              over the table, see{" "}
              <Link href="/guides/dining-room-lighting-design">dining room lighting design</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What size chandelier for a double-height foyer or staircase?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Use the calculator&apos;s width, but on the floor area of the void, not the whole room. For a
              void of 12 ft by 10 ft, the calculator gives 60 to 75 cm as a starting width.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="lede" style={{ marginTop: 16 }}>
              The drop rule does not apply here. A cascade made for a double-height space is sized to the
              real height between floors. The bottom still has to clear 2.1 m anywhere people walk. Think
              about where people see it from most, which is often a landing or a mezzanine.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lede" style={{ marginTop: 16 }}>
              The weight goes into the RCC slab, and the anchor goes in before the false ceiling closes.
              Elor measures on site before making one. For the rest of the stair, see{" "}
              <Link href="/guides/staircase-lighting-design">staircase lighting design</Link>. For the
              anchor, see the{" "}
              <Link href="/guides/false-ceiling-chandelier-weight">false ceiling chandelier weight guide</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">Does a ceiling fan change the chandelier size?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              A fan mostly changes where the chandelier can go. The bigger the chandelier, the more space
              it needs from the fan. Keep the chandelier&apos;s centre at least the fan&apos;s blade radius
              plus 600 mm plus the chandelier&apos;s own radius from the fan&apos;s centre. With a 1200 mm
              fan and a 70 cm chandelier, that is about 1.55 m. Layouts for rooms with a fan are in{" "}
              <Link href="/guides/chandelier-with-ceiling-fan">chandelier with a ceiling fan</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><h2 className="h-lg" style={{ textAlign: "center", marginBottom: 56 }}>Questions, answered</h2></Reveal>
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="faq-item" name="size-calculator-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight" style={{ textAlign: "center" }}>
          <Reveal><h2 className="h-lg">What should you do after you have a size?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ margin: "16px auto 0" }}>
              Treat the number as a starting range. Elor Lighting is based in Kerala and works on homes
              across India, and we measure on site before making a custom piece.{" "}
              <Link href="/consultation">Book a consultation</Link> for that visit, or{" "}
              <Link href="/customisation">start a custom piece</Link>{" "}
              if the room needs one made. To see what drives the cost, read the{" "}
              <Link href="/guides/chandelier-pricing-guide">chandelier pricing guide</Link>.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="cta-ctas" style={{ marginTop: 30 }}>
              <MagneticButton href="/consultation" variant="gold">Book a Consultation <span className="arr">→</span></MagneticButton>
              <MagneticButton href={CELESTIAL} variant="ghost" external>See the range</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <RelatedGuides currentSlug="chandelier-size-calculator" />
    </>
  );
}
