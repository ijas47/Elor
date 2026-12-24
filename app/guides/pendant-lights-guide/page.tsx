import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { guideDates } from "@/lib/guides";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { RelatedGuides } from "@/components/ui/RelatedGuides";

const TITLE = "Pendant Lights for Indian Homes: Room Guide";
const CRUMB = "Pendant Lights for Indian Homes: Room Guide";
const DESC =
  "How to choose and hang pendant lights in Indian homes: heights, spacing, and sizing for dining tables, kitchen islands, bedsides, and foyers.";
const PATH = "/guides/pendant-lights-guide";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);

const HERO_IMAGE = "/images/guides/pendant-lights-guide/pendant-lights-hero.webp";
const HERO_ALT =
  "Three warm pendant lights hanging 30 to 36 inches above a wooden dining table in an Indian home";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 1600, height: 893, alt: HERO_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
  },
};

function plain(text: string) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
}

function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <span key={i}>{part}</span>;
        const [, label, href] = m;
        if (href.startsWith("http")) {
          return (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)" }}>
              {label}
            </a>
          );
        }
        return (
          <Link key={i} href={href} style={{ color: "var(--gold)" }}>
            {label}
          </Link>
        );
      })}
    </>
  );
}

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="register-row">
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  );
}

function Para({ text, first = false }: { text: string; first?: boolean }) {
  return (
    <p style={first ? undefined : { marginTop: 16 }}>
      <Bold text={text} />
    </p>
  );
}

function Bold({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\*\*([^*]+)\*\*$/);
        return m ? <strong key={i}>{m[1]}</strong> : <Rich key={i} text={part} />;
      })}
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul style={{ marginTop: 16, paddingLeft: 20, listStyle: "disc" }}>
      {items.map((item) => (
        <li key={item.slice(0, 24)} style={{ marginTop: 8 }}>
          <Bold text={item} />
        </li>
      ))}
    </ul>
  );
}

function SubHead({ title }: { title: string }) {
  return <h3 style={{ marginTop: 28, fontSize: 20 }}>{title}</h3>;
}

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

const faqs = [
  { q: "What is the ideal height to hang pendant lights above a dining table?", a: "Hang the bottom of the pendant about 30 to 36 inches (75 to 90 cm) above the tabletop. That keeps the pool of light focused on the food while leaving clear eye contact across the table." },
  { q: "How many pendant lights do I need for a 6-foot kitchen island?", a: "Two medium pendants or three smaller pendants usually fit a 6-foot island best. Leave at least 6 to 12 inches inside each end of the counter and space the fixtures evenly so their light pools overlap gently." },
  { q: "Can you use pendant lights in a room with a ceiling fan?", a: "Yes, as long as the pendant drops sit completely outside the sweep of the fan blades. If a pendant hangs near or above the blade path, the spinning fan creates a harsh flickering shadow across the room." },
  { q: "Should hanging lights be warm white or cool white?", a: "Choose warm white (2700K-3000K) for dining tables, bedrooms, living corners, and foyers so the room feels inviting. Use natural white (4000K) over a kitchen island if you chop and prep food directly beneath it." },
  { q: "Do heavy pendant clusters need a concrete slab hook?", a: "Yes. Never hang a heavy glass or metal cluster from gypsum board or POP framing alone. Anchor a proper hook or rod straight into the concrete slab before the false ceiling closes." },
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
  datePublished: "2026-12-24",
  dateModified: MODIFIED,
  mainEntityOfPage: `${site.domain}${PATH}`,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
  })),
};

export default function PendantLightsGuide() {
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
              { name: CRUMB, path: PATH },
            ])
          ),
        }}
      />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Guides", path: "/guides" }, { name: CRUMB, path: PATH }]} />
          <Reveal as="span">
            <span className="eyebrow">Guide · Updated {UPDATED}</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              Pendant lights for Indian homes: height, spacing, and room guide
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              <Bold text={"A pendant light is a single or clustered hanging fixture suspended from the ceiling on a cord, rod, or chain. Two rules make or break pendant lights in Indian homes: hang them at the right height above the table or counter, and put them on their own switch clear of ceiling fan blades."} />
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <ul className="check-list">
              <li><span className="tick">✓</span><Bold text={"Hang dining and island pendants 30 to 36 inches above the surface so they light the table without blocking faces."} /></li>
              <li><span className="tick">✓</span><Bold text={"Keep every hanging drop outside the ceiling fan blade sweep to avoid flickering shadows."} /></li>
              <li><span className="tick">✓</span><Bold text={"Mark ceiling junction boxes and slab hooks before the gypsum or POP false ceiling closes."} /></li>
          </ul>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <div
            style={{
              position: "relative",
              aspectRatio: "16 / 9",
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
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <Row title={"Pendant light height and spacing rules by room"}>
              <Para first text={"Getting the drop length right matters more than picking a pricey shade. Hang a pendant too high and it glares into your eyes; hang it too low and people bump their heads or lose sightlines across the table."} />
              <div className="spec-wrap" style={{ marginTop: 16 }}>
                <table className="spec-table">
                  <thead>
                    <tr>
                      <th scope="col">Room or spot</th>
                      <th scope="col">Height above surface or floor</th>
                      <th scope="col">Spacing between pendants</th>
                      <th scope="col">Best bulb colour</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Dining table</th>
                      <td>30-36 inches above tabletop</td>
                      <td>24-30 inches centre to centre</td>
                      <td>2700K-3000K warm white</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Kitchen island or breakfast counter</th>
                      <td>30-36 inches above countertop</td>
                      <td>24-30 inches centre to centre</td>
                      <td>3000K warm white or 4000K natural white</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Bedside hanging lights</th>
                      <td>18-24 inches above nightstand</td>
                      <td>Centred over each side table</td>
                      <td>2700K-3000K warm white</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Living room corner or reading nook</th>
                      <td>Bottom at seated eye level or slightly above</td>
                      <td>Single drop or tight cluster</td>
                      <td>2700K-3000K warm white</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Foyer or stairwell cluster</th>
                      <td>At least 7 feet clear above walkway floor</td>
                      <td>Staggered heights in one canopy</td>
                      <td>2700K-3000K warm white</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Row>
            <Row title={"Pendant lights vs chandeliers: how to pick"}>
              <Para first text={"Homeowners often mix these two up, which leads to an undersized dining fixture or an overcrowded hallway."} />
              <Bullets items={["**Pick a pendant light** when you want a focused pool of light over one spot: a dining table, a breakfast counter, a bedside table, or a reading chair. Pendants have a cleaner, narrower footprint and work well in pairs or rows of three.", "**Pick a chandelier** when you want a broad centerpiece that fills a larger living room or double-height space with light from multiple arms."]} />
              <Para text={"If you are weighing a statement fixture for your main seating area, read our [chandelier for living room](/guides/chandelier-for-living-room) guide before fixing the ceiling point."} />
            </Row>
            <Row title={"How to plan pendants in each room"}>
              <SubHead title={"Dining table pendants"} />
              <Para first text={"For a 6-seater or 8-seater rectangular dining table, you have two clean choices: one linear pendant that runs along the centre, or a row of two to three matching pendants. Keep the total span of the fixtures about 12 inches narrower than the table length on each end so nobody bumps a shade while standing up."} />
              <Para text={"Put the dining pendants on a dimmer if the bulb allows it. Bright light works for family dinners, while a softer setting feels calm later in the evening. See our full [dining room lighting design](/guides/dining-room-lighting-design) guide for pairing pendants with ceiling spots."} />
              <SubHead title={"Kitchen island and breakfast counter pendants"} />
              <Para first text={"Over an island, decide first whether the pendants are for food prep or for evening mood. Open-bottom glass or smooth metal shades push useful task light down onto the counter and wipe clean of cooking steam and oil."} />
              <Para text={"Avoid fabric or woven rattan shades right near a hob: they trap kitchen grease and discolour quickly. For the rest of the counter and cabinet layers, check our [kitchen lighting design](/guides/kitchen-lighting-design) guide."} />
              <SubHead title={"Bedside hanging lights"} />
              <Para first text={"Hanging a slim pendant over each nightstand frees up space on the table for books, glasses, and phones. Hang the shade slightly forward of the headboard so it clears pillows, and pick a shaded or frosted glass design so the bare bulb never shines straight into your eyes while you lie down."} />
              <Para text={"Wire each bedside pendant to its own switch beside that side of the bed. One person should be able to read while the other sleeps. Our [bedroom lighting design](/guides/bedroom-lighting-design) guide covers how to pair bedside drops with soft ceiling light."} />
              <SubHead title={"Foyer and double-height clusters"} />
              <Para first text={"In a foyer or stairwell, a staggered cluster of three to seven pendants fills tall vertical space nicely. Keep the lowest glass piece at least 7 feet above any floor or stair tread where people walk, and make sure the door swings completely clear of the lowest drop."} />
              <Para text={"Double-height foyers almost always need longer cords or rods than standard off-the-shelf fittings carry. Measure the full slab-to-floor height before ordering so you are not forced to splice wires on site."} />
            </Row>
            <Row title={"Ceiling fans, false ceilings, and wiring points"}>
              <Para first text={"Indian homes rely on ceiling fans, and fans are the single biggest reason pendant lights go wrong. Never place a hanging light above or close to a fan's blade circle: the spinning blades chop the light beam and throw a dizzying strobe shadow across the room. Plan the fan location and the pendant location together on the same drawing. Our [chandelier with ceiling fan](/guides/chandelier-with-ceiling-fan) guide shows the safe clearances to keep."} />
              <Para text={"Before the gypsum or POP false ceiling closes, mark the exact ceiling junction box for every pendant so you do not end up with an off-centre drop over your dining table or island. Anchor any heavy glass or metal cluster directly to the concrete slab rather than relying only on gypsum board. Check our [false ceiling chandelier weight](/guides/false-ceiling-chandelier-weight) guide for safe slab-hook planning."} />
              <Para text={"In humid and coastal Indian homes, such as Kerala, salt air and monsoon damp cause cheap plated mild steel canopies and chains to pit and rust early. Pick powder-coated aluminium, solid brass, or glass shades so the hardware holds its finish."} />
            </Row>
            <Row title={"Ready pendant lights or custom-made drops?"}>
              <Para first text={"Ready hanging lights and pendants from [Celestial Lights](https://www.celestiallights.in) fit standard ceiling heights, straight kitchen counters, and compact dining tables well. Check the cord length, canopy width, and bulb holder before you buy."} />
              <Para text={"When your home has a double-height foyer, an awkward off-centre ceiling point, or needs a custom canopy plate, drop length, or metal finish, our [customisation](/customisation) team can build the piece to match your room drawing. If you want help placing pendants alongside ceiling fans and downlights across the house, talk to our [lighting designer](/lighting-designer). Design services are free*. You can also browse fixture styles in our [lighting collections](/collections)."} />
            </Row>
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
                <details className="faq-item" name="pendant-lights-guide-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a"><Bold text={f.a} /></p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides currentSlug="pendant-lights-guide" />
    </>
  );
}
