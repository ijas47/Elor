import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { guideDates } from "@/lib/guides";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { RelatedGuides } from "@/components/ui/RelatedGuides";

const TITLE = "Warm White vs Cool White: Kelvin, CRI and Beam Angle";
const META_TITLE = "Warm White vs Cool White: Kelvin, CRI, Beam";
const CRUMB = "Warm White vs Cool White";
const DESC =
  "Warm white vs cool white for Indian homes: 2700K to 3000K for living rooms, 4000K where you work, CRI 90 where colour matters, and a beam that fits.";
const PATH = "/guides/colour-of-light";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const HERO_IMAGE = "/images/guides/colour-of-light/warm-living-dining-light.webp";
const HERO_ALT =
  "A city-apartment living and dining room at night in warm light, with a brass pendant, a glowing cove, and a city view beyond the windows";
const BODY_IMAGE = "/images/guides/colour-of-light/beam-of-light-on-plaster-wall.webp";
const BODY_ALT =
  "A narrow beam of warm light from a ceiling slot falling across a plaster wall and the edge of a framed painting";

export const metadata: Metadata = {
  title: META_TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: META_TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 1600, height: 893, alt: HERO_ALT }],
  },
};

const rooms: { h: string; p: React.ReactNode }[] = [
  {
    h: "Living, dining, bedroom: 2700K to 3000K",
    p: "This is the evening colour of the house. Skin, timber, and brass read as themselves. A living room that also hosts dinner can sit at 3000K so the table is clear without the room going cold. Bedrooms stay at 2700K.",
  },
  {
    h: "Kitchen worktop and study: 4000K, on its own switch",
    p: "Chopping, reading a plan, and matching fabric need a clearer white than a sofa does. Put 4000K on the task layer only: under-cabinet strips, a desk lamp, a mirror light. Leave the room’s decorative light at 3000K so the kitchen does not look like an office after eight.",
  },
  {
    h: "Bathroom mirror: 3000K to 4000K, from the sides",
    p: "A single downlight above the mirror puts the eyes in shadow. Two lights at face height, 3000K if the bath is meant to be calm, 4000K if makeup and shaving are the job. Match the two fittings. A 2700K sconce beside a 4000K mirror is the mistake people notice and cannot name.",
  },
  {
    h: "Facade and garden: 2700K to 3000K, aimed down",
    p: <>Warm light on laterite, timber, and planting. Cool white on a house front reads as a compound light, not architecture. Keep the beam on the wall and the path. A coastal site also needs a fitting that can live in salt air. That choice is in the <Link href="/guides/coastal-lighting-kerala">coastal guide</Link>.</>,
  },
];

const faqs = [
  {
    q: "Is warm white the same as 2700K?",
    a: "Not exactly. 2700K is the warmer of the two warm whites on this page, a slightly amber light. 3000K is also sold as warm white and looks a little cleaner. Read the K number on the box, because the word alone does not tell you which one you are buying.",
  },
  {
    q: "Can I mix warm white and cool white in one room?",
    a: "Not in the same view. Side by side, the warm lamp looks dirty and the cool one looks blue. Pick one warm white for the room. If a worktop or desk needs a clearer light, give it 4000K on its own switch.",
  },
  {
    q: "Which is better for a Kerala living room?",
    a: "Warm white. Use 3000K if the room also hosts dinner, and 2700K if it is a quieter lounge. Cool white in a living room makes timber and skin look grey. Keep CRI at 90 or above so the teak and fabric look right.",
  },
  {
    q: "What is Kelvin on a light?",
    a: "Kelvin (K) is the colour of the white, not its brightness. 2700K is the warm white of an old filament lamp. 3000K is a clean warm white. 4000K is a neutral white. 6500K is daylight white. A brighter lamp is more lumens, not a higher Kelvin.",
  },
  {
    q: "Should a Kerala home use cool white?",
    a: "Use 2700K to 3000K in the rooms you sit in. Use 4000K only on the work surface, the study, and sometimes the mirror. 5000K and 6500K belong in a workshop, a clinic, and a security floodlight. In a living room they make timber and skin look grey.",
  },
  {
    q: "What CRI should I ask for?",
    a: "CRI 90 or above wherever people, food, fabric, timber, or art are looked at. CRI 80 is acceptable in a store room, a service corridor, and some outdoor floods. A low CRI is why a silk sari or a teak door looks dull under a cheap LED and right under the showroom light.",
  },
  {
    q: "What beam angle do I need?",
    a: "About 8 to 15 degrees to pick out a painting or a column. About 24 to 36 degrees for a table or a general accent. About 45 to 60 degrees to wash a wall evenly. A wide beam on a small painting spills onto the wall around it. A narrow beam used as the only light in a room leaves the corners dark.",
  },
  {
    q: "Can one fitting do every job?",
    a: "No. A room needs layers on separate switches: a soft ambient light, a task light where hands work, an accent on what you want seen, and the decorative piece, which is often the chandelier. One downlight grid on one switch gives you a bright ceiling and a flat room.",
  },
  {
    q: "When do these decisions have to be made?",
    a: "Before the false ceiling closes. Beam position, the separate circuits, and the anchor for a chandelier are all in the slab or the conduit. Changing Kelvin later is a driver or a lamp. Changing where the light lands means opening the ceiling.",
    link: true,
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
  datePublished: "2026-09-23",
  dateModified: MODIFIED,
  mainEntityOfPage: `${site.domain}${PATH}`,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: "link" in f && f.link ? `${f.a} The ceiling and lighting design guide covers the order of work.` : f.a,
    },
  })),
};

export default function ColourOfLightGuide() {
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
          <Reveal as="span"><span className="eyebrow">Technical · Updated {UPDATED}</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              Warm white vs cool white, and the three numbers that decide how a room feels
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              Warm white is about 2700K to 3000K, the colour this guide recommends for living rooms. Cool white is a higher Kelvin and can make a home feel like a clinic. CRI and beam angle still matter. Ready fittings are at{" "}
              <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights</a>. Elor can write the plan. Design services are free*.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <ul className="check-list" style={{ marginTop: 28 }}>
              <li><span className="tick">✓</span>Warm white is about 2700K to 3000K. It is the colour this guide recommends for living rooms.</li>
              <li><span className="tick">✓</span>Cool white is a higher Kelvin. It is bluer, and in a home it can feel like a clinic.</li>
              <li><span className="tick">✓</span>CRI and beam angle still matter. A good colour on a bad lamp still looks wrong.</li>
            </ul>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lede" style={{ marginTop: 22 }}>
              A fitting is not specified by its shape alone. Kelvin is the
              colour of the white. CRI is how truly colours appear under it.
              Beam angle is where that light falls. Get those three right and
              a simple room reads as considered. Get them wrong and an
              expensive chandelier still looks harsh.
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
          <Reveal><h2 className="h-lg">What do people mean by warm white and cool white?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Warm white and cool white are shop words for Kelvin. Warm white is the soft, slightly yellow light of the 2700K and 3000K rows in the table below. Cool white is the bluer end, 5000K and above. The table shows 6500K. These are the whites we keep for workshops, clinics, and security floods. In between sits 4000K, a neutral white for work surfaces.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Word on the box</th>
                    <th>Kelvin</th>
                    <th>What it looks like</th>
                    <th>Use it for</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Warm white</td>
                    <td>2700K</td>
                    <td>Warm, slightly amber</td>
                    <td>Bedrooms, lounges, hospitality</td>
                  </tr>
                  <tr>
                    <td>Warm white</td>
                    <td>3000K</td>
                    <td>Warm white, cleaner</td>
                    <td>Living, dining, most of the house</td>
                  </tr>
                  <tr>
                    <td>Neutral white</td>
                    <td>4000K</td>
                    <td>Neutral white</td>
                    <td>Kitchen worktops, study, some mirrors</td>
                  </tr>
                  <tr>
                    <td>Cool white, daylight</td>
                    <td>6500K</td>
                    <td>Daylight, blue-white</td>
                    <td>Workshops and security floods</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="form-note" style={{ marginTop: 12 }}>
              Brands do not all print the words the same way, so read the K number on the box, not the label. The honest trade-off: warm white is kind to skin and timber but is not the clearest light for chopping or reading a plan. That is why the worktop gets its own 4000K light below, and the rest of the room stays warm.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">Is Kelvin colour or brightness?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Kelvin is colour, not brightness. People say “cool white is brighter.” It is only bluer. Brightness
              is lumens. In a Kerala house the rooms you live in want a warm
              white, close to the filament lamps the eye still treats as
              evening light.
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
            <p className="lede" style={{ marginTop: 16 }}>
              The Kelvin table above is the whole range this guide uses.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="form-note" style={{ marginTop: 12 }}>
              Mix two Kelvins in one view and the warmer one looks dirty and
              the cooler one looks blue. Pick one colour for the room, and a
              second only on a task that has its own switch.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">Where does each colour belong?</h2></Reveal>
        </div>
        <div className="wrap">
          <Stagger className="register">
            {rooms.map((room) => (
              <StaggerItem key={room.h} className="register-row">
                <h3>{room.h}</h3>
                <p>{room.p}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What is CRI, and why does it matter?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              CRI is whether the colour is true. Colour Rendering Index runs from 0 to 100. Sunlight is the
              reference. A CRI 80 downlight can be bright and still turn teak
              grey and a tomato dull. Ask for CRI 90, and R9 above 50 if the
              sheet lists it, in every room where material is part of the
              design: living, dining, bedroom, retail, a hotel lobby.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 16 }}>
              The showroom is the test. Look at a wood sample and a fabric
              under the fitting you intend to buy, then under the site’s
              existing light. If they disagree, the specification is wrong,
              whatever the brochure says.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What does beam angle change?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Beam angle is where the light stops. The number in degrees is the cone. A narrow cone is a spotlight.
              A wide cone is a wash. A downlight that hurts to look at is often a beam and position problem, not a colour one. The{" "}
              <Link href="/guides/why-downlights-glare">downlight glare guide</Link> covers that. The decorative chandelier is a separate
              decision. Its size comes from the room, which the{" "}
              <a href="/guides/chandelier-size-calculator">size calculator</a>{" "}
              covers.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Beam</th>
                    <th>Typical angle</th>
                    <th>What it is for</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Narrow spot</td>
                    <td>8° to 15°</td>
                    <td>A painting, a niche, a column</td>
                  </tr>
                  <tr>
                    <td>Medium</td>
                    <td>24° to 36°</td>
                    <td>A dining table, a seating group, retail</td>
                  </tr>
                  <tr>
                    <td>Wide flood</td>
                    <td>45° to 60°</td>
                    <td>An even wash down a wall</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">Why does a room need four layers on four switches?</h2></Reveal>
          <Reveal delay={0.06}>
            <ul className="check-list" style={{ marginTop: 28 }}>
              <li><span className="tick">✓</span>Ambient. Cove or a quiet downlight grid, so you can cross the room. Dimmed low in the evening.</li>
              <li><span className="tick">✓</span>Task. Under the cabinet, over the desk, beside the bed. Brighter than the ambient layer, and able to go off when the work stops.</li>
              <li><span className="tick">✓</span>Accent. A narrow beam on the thing the room is about: a wall, a courtyard, a stair.</li>
              <li><span className="tick">✓</span>Decorative. The chandelier or pendant, which is seen as an object and also throws light. It is not a substitute for the other three.</li>
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              The circuits for those layers, and the anchor for anything heavy,
              go in before the ceiling boards. How the layers fit on one drawing is
              in our guide to{" "}
              <a href="/guides/how-a-lighting-plan-is-built">ambient, task and accent lighting</a>.
              The{" "}
              <a href="/guides/false-ceiling-chandelier-weight">false-ceiling guide</a>{" "}
              is the sequence. Salt air changes which metal you can use outside
              and in a coastal room. That is the{" "}
              <a href="/guides/coastal-lighting-kerala">coastal guide</a>.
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
                <details className="faq-item" name="colour-of-light-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">
                    {f.a}
                    {"link" in f && f.link ? (
                      <>
                        {" "}The <Link href="/guides/ceiling-and-lighting-design">ceiling and lighting design guide</Link> covers the order of work.
                      </>
                    ) : null}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides currentSlug="colour-of-light" />

      <section className="sec glow-top">
        <div className="wrap-tight" style={{ textAlign: "center" }}>
          <Reveal><h2 className="h-lg">Bring the sample. We&rsquo;ll put it under the light.</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ margin: "16px auto 0" }}>
              Ready fittings, chosen by the colour of light you specify, are at{" "}
              <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights</a>
              . Design services are free*. *T&C apply.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lede" style={{ margin: "16px auto 0" }}>
              Wood, fabric, or a photo of the room is enough. The Kannur
              store has the range lit, so the Kelvin is
              something you see rather than take on trust. The Kozhikode and Kochi centres
              are opening soon.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="cta-ctas" style={{ marginTop: 30 }}>
              <MagneticButton href="/consultation" variant="gold">Book a Consultation <span className="arr">→</span></MagneticButton>
              <MagneticButton href="/stores" variant="ghost">Visit a store</MagneticButton>
              <MagneticButton href={CELESTIAL} variant="ghost" external>See the range <span className="arr">→</span></MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
