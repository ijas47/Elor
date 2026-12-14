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

const TITLE = "Lighting Layout and Plan for Indian Homes: Layers, Scenes";
const META_TITLE = "Lighting Layout and Plan for Indian Homes: Layers, Scenes";
const DESC =
  "Lighting layout for Indian homes: start from the furniture, mark ambient, task and accent light on a reflected ceiling plan, one circuit each, then the scenes.";
const PATH = "/guides/how-a-lighting-plan-is-built";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const HERO_IMAGE = "/images/guides/how-a-lighting-plan-is-built/layered-living-room-lighting.webp";
const HERO_ALT =
  "A city-apartment living room with a hidden ceiling cove, recessed downlights, a pendant over the coffee table, and a wash on a stone wall";
const BODY_IMAGE = "/images/guides/how-a-lighting-plan-is-built/hidden-led-cove-strip.webp";
const BODY_ALT =
  "A hidden LED cove strip washing the edge of a ceiling, with the lamp itself out of view";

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

const steps = [
  {
    h: "1. Name what should be seen",
    p: "A wall, a painting, a worktop, a path, a courtyard, a place to sit. The plan is a list of those things and the light each one needs. A ceiling full of identical downlights is what you get when that list was never written.",
  },
  {
    h: "2. Draw the furniture first",
    p: "The sofa, the table, the bed, and the art decide the points. A downlight centred on an empty ceiling drawing lands on nobody once the dining table moves. We ask for the furniture plan, or a marked-up photo, before a single point is fixed.",
  },
  {
    h: "3. Give each job its own layer",
    p: "Ambient light lets you cross the room. Vertical light puts brightness on the wall and the art. Task light sits where hands work. Concealed light, in a cove or a pelmet, gives the ceiling and the joinery depth. The chandelier or pendant is the object in the room, and it is specified on top of those layers, not instead of them. Each layer gets its own switch.",
  },
  {
    h: "4. Treat the wall as a surface",
    p: "A calm wall is a wash: fittings set off the wall, spaced so the bright arcs overlap, with an optic made for vertical light. A downlight aimed at a wall from too close paints a row of scallops. On a ceiling around 3 m, the setback often lands between 600 mm and 900 mm, and the spacing follows the setback. The optic and the ceiling build-up change that. We check it on the section, not from a number applied to every room.",
  },
  {
    h: "5. Resolve the ceiling before choosing the fitting",
    p: "Gypsum depth, a deep baffle, where the driver sits, and whether a trimless fitting has room to recess. Glare is settled here. A pretty fitting with the lamp in your eye at the sofa fails, whatever the finish. That is the [downlight guide](/guides/why-downlights-glare). Heavy pieces anchor into the slab. That sequence is the [false-ceiling guide](/guides/false-ceiling-chandelier-weight).",
  },
  {
    h: "6. Write the scenes",
    p: "The same installation should do three evenings. Quiet: ambient and the decorative piece low, a little vertical light left on so the room keeps its depth. Guests: ambient up, the piece on, task light off. Looking at the art or the courtyard: vertical light up, ambient down. If every layer is on one dimmer, you only have one scene, brighter or darker.",
  },
];

const faqs = [
  {
    q: "What is a lighting layout?",
    a: "It is another name for a lighting plan. It is a drawing of the ceiling seen from below, with every light, circuit and switch marked. It is drawn from the furniture, in layers: ambient, task, accent and decorative. It is drawn on the reflected ceiling plan.",
  },
  {
    q: "What is the difference between task lighting and accent lighting?",
    a: "Task light is for doing. It lights a surface where hands work, like a worktop or a desk. Accent light is for looking. It puts brightness on a wall, a painting or a feature, which is why we also call it vertical light. Each gets its own switch, so the art can glow while the worktop light is off.",
  },
  {
    q: "What is a lighting plan?",
    a: "A drawing, or a marked ceiling, that says where each light goes, which circuit it is on, what colour it is, and what it is meant to light. It is made before the false ceiling closes. The chandelier is one line on that plan, not the whole plan.",
  },
  {
    q: "Why not fill the ceiling with downlights?",
    a: "A grid lights the floor evenly and leaves the walls dark. Rooms feel flat because the eye reads vertical brightness, not a bright ceiling. Downlights stay in the plan where a task or a path needs them. They stop being the only idea.",
  },
  {
    q: "What is a wall wash?",
    a: "A row of fittings set back from a wall so the light covers it from top to bottom without a row of bright arcs. The setback, the spacing, and the optic have to agree. On a typical home ceiling the setback is often 600 mm to 900 mm, then checked against the real section.",
  },
  {
    q: "What are lighting scenes?",
    a: "The same fittings at different levels for different uses of the room. Evening, guests, and looking at art are three useful ones in a home. They need the layers on separate circuits, or on a dimmer that can recall those levels.",
  },
  {
    q: "What do I need to send Elor?",
    a: "A floor plan if you have one, ceiling height, a photo of the room or the site, and a note on how the room is used. A picture of a light you like is welcome. The picture sizes the piece. The plan places everything else.",
  },
  {
    q: "Can this be done if I am not in Kerala?",
    a: "The plan and the quotation can be done from drawings and video. The slab anchor and the installation need someone on site, arranged from the Kannur centre. The Kochi and Kozhikode centres are opening soon.",
  },
];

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
            <a key={i} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          );
        }
        return (
          <Link key={i} href={href}>
            {label}
          </Link>
        );
      })}
    </>
  );
}

const layerRows = [
  ["Ambient (general)", "Lets you cross the room", "Downlights where a path needs them", "Own circuit"],
  ["Task", "Light where hands work", "Kitchen worktop, desk, reading light by the bed", "Own circuit, off in most scenes"],
  ["Accent (vertical)", "Brightness on walls and art", "A wash on a stone wall, a painting", "Own circuit, up for the art scene"],
  ["Decorative", "The object in the room", "Pendant over the coffee table, a chandelier", "Own circuit, dimmed"],
  ["Concealed", "Depth in the ceiling and joinery", "Cove strip at the ceiling edge, lit shelves", "Own circuit"],
];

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
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": "https://www.elorlighting.com/guides/how-a-lighting-plan-is-built#howto",
  "name": "How to plan a lighting layout",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Name what should be seen",
      "text": "A wall, a painting, a worktop, a path, a courtyard, a place to sit. The plan is a list of those things and the light each one needs. A ceiling full of identical downlights is what you get when that list was never written.",
      "url": "https://www.elorlighting.com/guides/how-a-lighting-plan-is-built"
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Draw the furniture first",
      "text": "The sofa, the table, the bed, and the art decide the points. A downlight centred on an empty ceiling drawing lands on nobody once the dining table moves. We ask for the furniture plan, or a marked-up photo, before a single point is fixed.",
      "url": "https://www.elorlighting.com/guides/how-a-lighting-plan-is-built"
    },
    {
      "@type": "HowToStep",
      "position": 3,
      "name": "Give each job its own layer",
      "text": "Ambient light lets you cross the room. Vertical light puts brightness on the wall and the art. Task light sits where hands work. Concealed light, in a cove or a pelmet, gives the ceiling and the joinery depth. The chandelier or pendant is the object in the room, and it is specified on top of those layers, not instead of them. Each layer gets its own switch.",
      "url": "https://www.elorlighting.com/guides/how-a-lighting-plan-is-built"
    },
    {
      "@type": "HowToStep",
      "position": 4,
      "name": "Treat the wall as a surface",
      "text": "A calm wall is a wash: fittings set off the wall, spaced so the bright arcs overlap, with an optic made for vertical light. A downlight aimed at a wall from too close paints a row of scallops. On a ceiling around 3 m, the setback often lands between 600 mm and 900 mm, and the spacing follows the setback. The optic and the ceiling build-up change that. We check it on the section, not from a number applied to every room.",
      "url": "https://www.elorlighting.com/guides/how-a-lighting-plan-is-built"
    },
    {
      "@type": "HowToStep",
      "position": 5,
      "name": "Resolve the ceiling before choosing the fitting",
      "text": "Gypsum depth, a deep baffle, where the driver sits, and whether a trimless fitting has room to recess. Glare is settled here. A pretty fitting with the lamp in your eye at the sofa fails, whatever the finish. That is the downlight guide. Heavy pieces anchor into the slab. That sequence is the false-ceiling guide.",
      "url": "https://www.elorlighting.com/guides/how-a-lighting-plan-is-built"
    },
    {
      "@type": "HowToStep",
      "position": 6,
      "name": "Write the scenes",
      "text": "The same installation should do three evenings. Quiet: ambient and the decorative piece low, a little vertical light left on so the room keeps its depth. Guests: ambient up, the piece on, task light off. Looking at the art or the courtyard: vertical light up, ambient down. If every layer is on one dimmer, you only have one scene, brighter or darker.",
      "url": "https://www.elorlighting.com/guides/how-a-lighting-plan-is-built"
    }
  ]
};

export default function LightingPlanGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Guides", path: "/guides" },
              { name: "Lighting Layout and Plan", path: PATH },
            ])
          ),
        }}
      />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Guides", path: "/guides" }, { name: "Lighting Layout and Plan", path: PATH }]} />
          <Reveal as="span"><span className="eyebrow">Technical · Updated {UPDATED}</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              The ceiling is the last<br /><span className="serif-i">thing we draw.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ marginTop: 18, fontSize: "1.2rem", color: "var(--pearl)" }}>
              <strong>How to plan a lighting layout</strong>
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              A lighting layout, or lighting plan, is a drawing of the ceiling seen from below. Every light, circuit and switch is marked on it. It is drawn from the furniture, not from a blank ceiling. It is built in layers: ambient, task, accent and decorative. We make it before the false ceiling closes. This page is the order we draw it in.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="lede" style={{ marginTop: 16 }}>
              A lighting plan names what should be seen, then gives each of those things its own light. The fittings hide in the ceiling. They are not the design. We use the same order for a house, a hotel or a shop, before the gypsum goes up.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p style={{ marginTop: 24 }}><strong>In short</strong></p>
            <ul style={{ marginTop: 12, paddingLeft: 20, listStyle: "disc" }}>
              <li style={{ marginTop: 8 }}>Draw the furniture first. The lights follow the sofa, the table, the bed and the art.</li>
              <li style={{ marginTop: 8 }}>Give ambient, task, accent, concealed and decorative light a circuit each.</li>
              <li style={{ marginTop: 8 }}>Mark it all on the reflected ceiling plan before the ceiling closes.</li>
              <li style={{ marginTop: 8 }}>Write the scenes last. Separate circuits are what make more than one scene possible.</li>
            </ul>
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
          <Reveal><h2 className="h-lg">Ambient, task and accent lighting: the layers on a lighting plan</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              A lighting plan has five layers. Each one does one job and gets its own switch. These are the types of lighting in interior design, named the way we draw them.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <strong>Ambient light</strong> is the general light. It lets you cross the room. Downlights belong here where a path needs them, but a ceiling grid of them lights the floor and leaves the walls dark. Where downlights go is in the <Link href="/guides/downlight-placement">downlight placement guide</Link>.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <strong>Task light</strong> sits where hands work. Think of a kitchen worktop, a desk or a reading light by the bed. It is the one place 4000K is used. The rest of the room shares one Kelvin, agreed once.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <strong>Accent light</strong> puts brightness on a wall, a painting or a feature. On this page we also call it vertical light, because it lights upright surfaces. A room feels flat without it, since the eye reads brightness on the walls, not on the ceiling. A calm, even wall is a wall wash. Step 4 explains it.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <strong>Decorative light</strong> is the chandelier or the pendant. It is the object in the room. It goes on top of the other layers, not in place of them. Its size comes from the room, and heavy pieces anchor into the slab.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <strong>Concealed light</strong> sits in a cove or a pelmet. You see the glow, not the lamp. It gives the ceiling and the joinery depth.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>Job</th>
                    <th>Example in a home</th>
                    <th>Switch</th>
                  </tr>
                </thead>
                <tbody>
                  {layerRows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => (
                        <td key={i}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 16 }}>
              The drawback is honest: five circuits mean more wiring and more switches than one. That has to be agreed before the ceiling closes, because it is hard to add a circuit after.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Stagger className="register">
            {steps.map((step) => (
              <StaggerItem key={step.h} className="register-row">
                <h2>{step.h}</h2>
                <p>
                  <Rich text={step.p} />
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What is a reflected ceiling plan?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              A reflected ceiling plan is the ceiling drawn as if you saw it from below, in a mirror on the floor. That way it lines up with the floor plan, the right way round. Every light, fan, anchor and circuit is marked on it. It is the drawing a lighting layout lives on.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              If an architect or interior designer is on the job, they send us the ceiling drawing and the furniture plan. If there is no drawing yet, a floor plan, the ceiling height and a photo of the room are enough to start.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>On that drawing we mark:</p>
            <ul className="check-list" style={{ marginTop: 16 }}>
              <li><span className="tick">✓</span>a point for every layer, set against the furniture</li>
              <li><span className="tick">✓</span>which circuit each light is on, and its switch</li>
              <li><span className="tick">✓</span>the fan point</li>
              <li><span className="tick">✓</span>the chandelier&apos;s anchor in the slab</li>
              <li><span className="tick">✓</span>the wall wash row, set back from the wall</li>
              <li><span className="tick">✓</span>where each driver sits, and if the gypsum is deep enough for the fitting</li>
            </ul>
            <p className="lede" style={{ marginTop: 16 }}>
              A reflected ceiling plan is flat, and that is its limit. It does not show the ceiling depth or how bright a wall will look. So we check those on the section as well as on the plan. How the false ceiling itself is shaped, with its steps and coves, is in our <Link href="/guides/ceiling-and-lighting-design">false ceiling and lighting design guide</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">What the plan has to settle</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Colour, truth of colour, and beam are the three numbers on each
              fitting. They have their own guide:{" "}
              <a href="/guides/colour-of-light">Kelvin, CRI and beam angle</a>.
              If the lamp is visible from the sofa, the fitting is too shallow.
              That is{" "}
              <a href="/guides/why-downlights-glare">why a downlight glares</a>.
              The plan is where those numbers get a place in the room.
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
            <ul className="check-list" style={{ marginTop: 28 }}>
              <li><span className="tick">✓</span>A point for every layer, drawn against the furniture, not against a blank ceiling.</li>
              <li><span className="tick">✓</span>A separate circuit for ambient, vertical, task, concealed, and the decorative piece.</li>
              <li><span className="tick">✓</span>Kelvin agreed once for the room, with 4000K only on the work surface.</li>
              <li><span className="tick">✓</span>The chandelier’s anchor in the slab, and its size taken from the room. The <Link href="/guides/chandelier-size-calculator">size calculator</Link> does that part.</li>
              <li><span className="tick">✓</span>Outside, and on the coast, a fitting that can live in salt air. That is a materials choice, covered in the <Link href="/guides/coastal-lighting-kerala">coastal guide</Link>.</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">Three scenes, one installation</h2></Reveal>
          <Reveal delay={0.06}>
            <div className="spec-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>Quiet evening</th>
                    <th>Guests</th>
                    <th>Art or courtyard</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Ambient</td>
                    <td>Low</td>
                    <td>Up</td>
                    <td>Down</td>
                  </tr>
                  <tr>
                    <td>Wall and art</td>
                    <td>A little on</td>
                    <td>On</td>
                    <td>Full</td>
                  </tr>
                  <tr>
                    <td>Task</td>
                    <td>Off</td>
                    <td>Off</td>
                    <td>Off</td>
                  </tr>
                  <tr>
                    <td>Concealed</td>
                    <td>Low</td>
                    <td>On</td>
                    <td>Low</td>
                  </tr>
                  <tr>
                    <td>Chandelier</td>
                    <td>Low</td>
                    <td>On</td>
                    <td>Low, so the wall leads</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="form-note" style={{ marginTop: 12 }}>
              Levels are set in the room, on the dimmers, once the furniture
              is in. The plan’s job is to make those five rows possible.
            </p>
          </Reveal>
        </div>
      </section>


      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">Who draws the plan, and where do the fittings come from?</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              <Link href="/lighting-designer">Elor draws the plan</Link> and makes custom pieces. Ready fittings are at{" "}
              <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights, our sister store</a>
              . Design services are free*. *T&C apply. The Kerala whole-house plan, room by room, is in the{" "}
              <Link href="/guides/home-lighting-design">home lighting design guide</Link>
              . This page stays the method and the order of the drawing.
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
                <details className="faq-item" name="lighting-plan-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides currentSlug="how-a-lighting-plan-is-built" />

      <section className="sec glow-top">
        <div className="wrap-tight" style={{ textAlign: "center" }}>
          <Reveal><h2 className="h-lg">Send the plan of the room.</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ margin: "16px auto 0" }}>
              A floor plan, the ceiling height, and a photo are enough to
              start. You can see the layers switched separately in Kannur.
              The Kozhikode and Kochi centres are opening soon.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="cta-ctas" style={{ marginTop: 30 }}>
              <MagneticButton href="/consultation" variant="gold">Book a Consultation <span className="arr">→</span></MagneticButton>
              <MagneticButton href="/guides/colour-of-light" variant="ghost">Kelvin, CRI, beam</MagneticButton>
              <MagneticButton href={CELESTIAL} variant="ghost" external>See the range <span className="arr">→</span></MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
