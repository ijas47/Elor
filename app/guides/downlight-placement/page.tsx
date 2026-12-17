import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { guideDates } from "@/lib/guides";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { RelatedGuides } from "@/components/ui/RelatedGuides";

const TITLE = "Downlight and Spot Light Placement for Homes";
const CRUMB = "Downlight and Spot Light Placement";
const DESC =
  "Where to place downlights and spot lights at home: start from the furniture, hide the lamp in a deep concealed fitting, and keep spots out of the fan's sweep.";
const PATH = "/guides/downlight-placement";
const LINK = { color: "var(--gold)" } as const;
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);

const HERO_IMAGE = "/images/guides/downlight-placement/downlights-over-living-room-seating.webp";
const HERO_ALT =
  "Recessed downlights placed over a sofa and coffee table, with a ceiling fan on a separate point";
const BODY_IMAGE = "/images/guides/downlight-placement/deep-recessed-downlight.webp";
const BODY_ALT =
  "A deep recessed anti-glare downlight in a white ceiling, with a wooden fan blade nearby";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 1600, height: 893, alt: HERO_ALT }],
  },
};

const faqs = [
  { q: "How many downlights does a living room need?", a: "There is no single number. Start from the sofa, the tables, and any dark corners, and from whether a cove or a hanging piece will also be in the room. A regular grid often puts too many bright points in the middle of the view." },
  { q: "Can I fix placement after the ceiling is closed?", a: "Only by opening the ceiling at those points and making the boards good again. The cleaner time to place downlights is while the false ceiling is still open, with the furniture plan in hand." },
  { q: "Do downlights replace a chandelier?", a: "No. Downlights light the room or a task. A chandelier is a hanging piece you see. They can share a room, on separate switches, with the chandelier fixed to the slab, not to the false ceiling." },
  { q: "What is the difference between a downlight and a spotlight?", a: "A downlight is fixed and lights the floor, a path or a task below it. A spotlight is aimed at one thing, like a picture, a shelf or a wall. Many rooms use both, each on its own switch: downlights for paths and tasks, spots for the things you want seen." },
  { q: "Is a COB light better than a regular downlight?", a: "Not by itself. COB is a type of LED chip, and many downlights and spots use one inside. For comfort, what matters more is how deep the lamp sits in the fitting and the beam angle. Beam angles are explained in the colour of light guide." },
];

const faqBodies = [
  <>There is no single number. Start from the sofa, the tables, and any dark corners, and from whether a cove or a hanging piece will also be in the room. A regular grid often puts too many bright points in the middle of the view.</>,
  <>Only by opening the ceiling at those points and making the boards good again. The cleaner time to place downlights is while the false ceiling is still open, with the furniture plan in hand.</>,
  <>No. Downlights light the room or a task. A chandelier is a hanging piece you see. They can share a room, on separate switches, with the chandelier fixed to the slab, not to the false ceiling.</>,
  <>A downlight is fixed and lights the floor, a path or a task below it. A spotlight is aimed at one thing, like a picture, a shelf or a wall. Many rooms use both, each on its own switch: downlights for paths and tasks, spots for the things you want seen.</>,
  <>Not by itself. COB is a type of LED chip, and many downlights and spots use one inside. For comfort, what matters more is how deep the lamp sits in the fitting and the beam angle. Beam angles are explained in <Link href="/guides/colour-of-light" style={LINK}>the colour of light guide</Link>.</>,
];

const articleSchema = {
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
  datePublished: "2026-11-19",
  dateModified: MODIFIED,
  mainEntityOfPage: `${site.domain}${PATH}`,
  inLanguage: "en-IN",
  about: "Where to place downlights and spot lights in a home",
};

const faqSchema = {
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const { "@context": _bcContext, ...breadcrumbNode } = breadcrumbSchema([
  { name: "Guides", path: "/guides" },
  { name: CRUMB, path: PATH },
]);

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [articleSchema, breadcrumbNode, faqSchema],
};

export default function DownlightPlacementGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Guides", path: "/guides" }, { name: CRUMB, path: PATH }]} />
          <Reveal as="span">
            <span className="eyebrow">Guide · Updated {UPDATED}</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              Downlight and spot light placement for Indian homes
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              Place downlights and spot lights from the furniture and the seated eye, not from a grid across the ceiling. Hide the lamp up inside a deep fitting so it does not glare. Keep spots out of the fan&apos;s sweep, and use a cove so the room needs fewer of them. Elor plans the ceiling. Design services are free*.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <ul className="check-list">
              <li><span className="tick">✓</span>Start from the furniture and the sofa, not from a grid.</li>
              <li><span className="tick">✓</span>Hide the lamp in a deep fitting.</li>
              <li><span className="tick">✓</span>Use a cove so the room needs fewer spots.</li>
          </ul>

        </div>
      </section>


      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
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
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <div className="register-row">
              <h2>Start from the furniture and the seated eye</h2>
              <div>
                <p>A regular grid looks tidy on a drawing and often feels harsh in the room. The bright points sit in the middle of the view from the sofa, or they miss the table and the corners that need light.</p>
                <p style={{ marginTop: 16 }}>Start with the furniture plan. Mark where people sit, where they walk, and where a task happens. Place a downlight to serve those points, not to fill every tile of the ceiling. From a seated eye, you should see a quiet ceiling, not a row of lamps.</p>
                <p style={{ marginTop: 16 }}>Spacing varies with the fitting, the ceiling, and the other lights in the room. So there is no single downlight spacing to copy. Draw the downlight layout from the furniture plan instead.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Downlight, spot light or COB: what is the difference?</h2>
              <div>
                <p>A downlight, often sold as a concealed light, is fixed and lights the floor below it. A spot light is aimed at one thing, and COB is a kind of LED chip used inside many downlights and spots, not a separate place on the ceiling.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <div className="spec-wrap" style={{ marginTop: 0 }}>
            <table className="spec-table">
              <caption style={{ textAlign: "left", padding: "14px 18px 0", color: "var(--text)" }}>Downlight, spot light and COB compared</caption>
              <thead>
                <tr>
                  <th scope="col">Fitting</th>
                  <th scope="col">What it does</th>
                  <th scope="col">Where it goes</th>
                  <th scope="col">What to check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Downlight / concealed light</td>
                  <td>Fixed in the board. Lights a path, a task or the floor below</td>
                  <td>Over walkways and work areas, placed from the furniture</td>
                  <td>The lamp sits deep inside, and there is room above the board for the body and driver</td>
                </tr>
                <tr>
                  <td>Adjustable spot light</td>
                  <td>You aim it at one thing: a picture, a shelf or a wall</td>
                  <td>Where it can reach its target</td>
                  <td>Aimed at the object, never at the face of someone seated</td>
                </tr>
                <tr>
                  <td>COB downlight or spot</td>
                  <td>A downlight or spot with a COB LED chip inside</td>
                  <td>The same place as any downlight or spot</td>
                  <td>How deep the lamp sits, and the beam</td>
                </tr>
                <tr>
                  <td>Surface or track spot</td>
                  <td>Heads you can aim, fixed on the ceiling or on a rail you can slide</td>
                  <td>A wall you aim at, a kitchen run, or a room that will change</td>
                  <td>The feed and driver go in before the false ceiling closes. See <Link href="/guides/track-lighting" style={LINK}>track lighting</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <p className="lede" style={{ marginTop: 16 }}>Some shops also call a hidden LED strip a concealed light. That is cove or profile lighting, and it has its own guide: <Link href="/guides/cove-lighting-kerala" style={LINK}>cove and profile lighting</Link>.</p>
          <p className="lede" style={{ marginTop: 16 }}>The trade-off: a plan drawn from the furniture assumes the furniture stays put. If the art or the sofa will move, track lets you shift a head later. It looks more technical than a downlight, and it is not automatically better or cheaper.</p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <div className="register-row">
              <h2>Depth and cut-out, in plain words</h2>
              <div>
                <p>The lamp has to sit up inside the fitting, not at the mouth of the hole. If it sits too low, it shines into the eyes. That is the usual cause of glare, and the diagnosis is in <Link href="/guides/why-downlights-glare" style={{ color: "var(--gold)" }}>why downlights glare</Link>.</p>
                <p style={{ marginTop: 16 }}>The cut-out in the false ceiling has to match the down light fitting, and there has to be enough depth above the board for the body and the driver. That is decided while the ceiling is still open. The colour of the light should suit the rest of the room. Those numbers are in <Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>colour of light</Link>.</p>

                <figure style={{ marginTop: 24, marginBottom: 0 }}>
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
                      sizes="(max-width: 760px) 100vw, 480px"
                    />
                  </div>
                </figure>
              </div>
            </div>
            <div className="register-row">
              <h2>How they sit with a fan, a cove, and a chandelier</h2>
              <div>
                <p>Keep downlights out of the fan&apos;s blade sweep. A spot in that path flickers as the blades pass, and the fitting can get in the way of the fan. The usual layouts are in <Link href="/guides/chandelier-with-ceiling-fan" style={{ color: "var(--gold)" }}>chandelier with a ceiling fan</Link>.</p>
                <p style={{ marginTop: 16 }}>A cove can carry the room&apos;s soft wash, which means you need fewer spots. How to draw that recess is in <Link href="/guides/cove-lighting-kerala" style={{ color: "var(--gold)" }}>cove and profile lighting</Link>. The chandelier, if there is one, sits on its own circuit and is fixed to the slab, not to the false ceiling. That rule is in the <Link href="/guides/false-ceiling-chandelier-weight" style={{ color: "var(--gold)" }}>false-ceiling guide</Link>. The three jobs belong in one ceiling plan: <Link href="/guides/ceiling-and-lighting-design" style={{ color: "var(--gold)" }}>ceiling and lighting design</Link>.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Spot light design, room by room</h2>
              <div>
                <p>Good false ceiling spot light design changes from room to room. The rule stays the same: start from what happens in the room.</p>
                <p style={{ marginTop: 16 }}><strong>Living room.</strong> Place downlights over the walkways and from the seating, and keep them off the sofa backs. Put a spot on a painting or a feature wall, on its own switch. From the sofa, the ceiling should look quiet. More in the <Link href="/guides/living-room-lighting-design" style={LINK}>living room lighting guide</Link>.</p>
                <p style={{ marginTop: 16 }}><strong>Bedroom.</strong> No downlight over the bed. A person lying down looks straight up, so a lamp above the pillow is always in view. Put the downlights over the walkway and in front of the wardrobe. See the <Link href="/guides/bedroom-lighting-design" style={LINK}>bedroom lighting guide</Link>.</p>
                <p style={{ marginTop: 16 }}><strong>Kitchen.</strong> Set downlights close to the wall above the counter and aim them at the worktop. A light in the middle of the ceiling sits behind the cook, so you work in your own shadow. See the <Link href="/guides/kitchen-lighting-design" style={LINK}>kitchen lighting guide</Link>.</p>
                <p style={{ marginTop: 16 }}><strong>Dining room.</strong> The piece over the table does the main job. Add a soft fill, a cove or a few downlights, on a separate dimmer. If you add spots on the table, a 24 to 36 degree beam suits it, as the <Link href="/guides/dining-room-lighting-design" style={LINK}>dining room lighting guide</Link> says.</p>
                <p style={{ marginTop: 16 }}><strong>Hallway.</strong> A row of downlights down the middle lights the floor and leaves the walls dark. Light the walls too: set fittings closer to them, and light the end wall. See the <Link href="/guides/hallway-lighting-design" style={LINK}>hallway lighting guide</Link>.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Circuits and access</h2>
              <div>
                <p>Put the general wash, the spots, and any hanging piece on separate switches. A dimmer on the softer group makes a quiet evening possible without turning the room off.</p>
                <p style={{ marginTop: 16 }}>Leave a way to reach the driver later. A fitting sealed into a closed ceiling with no access is hard to service. Mark that access on the drawing before the boards go up.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Ready fittings, or a plan</h2>
              <div>
                <p>Look for ready downlights at <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights, our sister store</a>. It can match any quote. Elor plans where they go, how deep they sit, and how they work with the fan, the cove, and any chandelier.</p>
                <p style={{ marginTop: 16 }}>In Kerala, you can see the range lit at the Celestial Lights store in Kannur: Philips Building, Kannur 670005, open Monday to Saturday, 9:30 AM to 8:30 PM. The Kozhikode and Kochi centres are opening soon.</p>
                <p style={{ marginTop: 16 }}>If the ceiling is still open, <Link href="/consultation" style={{ color: "var(--gold)" }}>book a lighting consultation</Link> and place the spots with the rest of the house. The first session is free.</p>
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
                <details className="faq-item" name="downlight-placement-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">{faqBodies[i]}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <div className="cta-ctas" style={{ marginTop: 30 }}>
            <MagneticButton href="/consultation" variant="gold">Book a consultation <span className="arr">→</span></MagneticButton>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <h2 className="h-lg">More guides</h2>
          <p className="lede" style={{ marginTop: 16 }}>
            <Link href="/guides/why-downlights-glare" style={{ color: "var(--gold)" }}>Why downlights glare</Link> ·             <Link href="/guides/cove-lighting-kerala" style={{ color: "var(--gold)" }}>Cove and profile lighting</Link> ·             <Link href="/guides/ceiling-and-lighting-design" style={{ color: "var(--gold)" }}>Ceiling and lighting design</Link> ·             <Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>Colour of light</Link> ·             <Link href="/guides" style={{ color: "var(--gold)" }}>All lighting guides</Link>
          </p>
        </div>
      </section>

      <RelatedGuides currentSlug="downlight-placement" />
    </>
  );
}
