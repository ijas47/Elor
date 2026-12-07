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
import { guideArticles } from "@/lib/guide-articles";

const TITLE = "Living Room Lighting Design for Indian Homes";
const H1 = "Living room lighting design: plan the ceiling around the seating";
const CRUMB = "Living Room Lighting Design";
const DESC =
  "Living room lighting design for Indian homes: draw the seating and fan first, then plan cove, spots and one decorative piece on separate switches.";
const PATH = "/guides/living-room-lighting-design";
const HERO_IMAGE = "/images/guides/living-room-lighting-design/living-room-lighting-diagram.webp";
const HERO_ALT =
  "Diagram of a living room lit in layers: a ceiling cove, downlights, a pendant over the coffee table and a wall wash behind the sofa";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const others = guideArticles.filter((item) => item.slug !== "living-room-lighting-design");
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
      <Rich text={text} />
    </p>
  );
}

function Sub({ title, text }: { title: string; text: string }) {
  return (
    <>
      <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{title}</h3>
      <p style={{ marginTop: 8 }}>
        <Rich text={text} />
      </p>
    </>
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

const faqs = [
  {
    q: "What is the best lighting for a living room?",
    a: "Layers on separate switches: a soft general light such as a cove, task light where people read, an accent on a wall or art, and one decorative piece. Place them around the seating and the fan, not in a grid. Use warm white for most living rooms.",
  },
  {
    q: "Which false ceiling lights suit a hall?",
    a: "A cove or profile light at the edge for soft light, downlights over the walkways and deep enough to hide the lamp, spots for art, and a decorative piece fixed to the slab. Draw all of them before the gypsum or POP closes.",
  },
  {
    q: "Should living room lights be warm or cool white?",
    a: "Warm white, about 2700K to 3000K. Use 3000K if the room also hosts dinner and 2700K for a quieter lounge. Cool white makes timber and skin look grey in a living room.",
  },
  {
    q: "Do I need a chandelier in the living room?",
    a: "No. A chandelier or pendant is the decorative layer, and a living room can work well without one. If you want one, give it its own point away from the fan, fix it to the slab, and put it on its own switch.",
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
  datePublished: "2026-12-01",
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

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 1200, height: 800, alt: HERO_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
  },
};

export default function LivingRoomLightingDesignGuide() {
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
            <span className="eyebrow">Technical · Updated {UPDATED}</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              {H1}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 28 }}>
              <Rich text={"Good living room lighting design uses four layers, each on its own switch: a soft general light (often a cove), light where people read, an accent on a wall or art, and one decorative piece. Draw the sofa and the fan first. Then place the ceiling lights around them, before the false ceiling closes."} />
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"The Indian living room, often called the hall, does a lot of jobs. Guests sit there, the TV is there, and the fan runs for much of the year. One row of downlights on one switch cannot do all of that."} />
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"This guide covers living room ceiling lighting design in order: the layers, the fan, the TV wall and the switches. It is for homes anywhere in India, with a Kerala section near the end."} />
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <div
            style={{
              position: "relative",
              aspectRatio: "3 / 2",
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
            <Row title={"What lighting does a living room need?"}>
              <Para first text={"Four layers, each on its own switch. None of them can stand in for the others."} />
              <Bullets items={["**General light.** A soft light to cross the room and talk by. Usually a cove, sometimes with a few downlights.", "**Task light.** Light where people read: a lamp beside the sofa, or a spot over a desk. It is brighter, and it goes off when the reading stops.", "**Accent light.** A narrow beam on the thing the room is about: a painting, a stone wall, a shelf.", "**Decorative piece.** A chandelier or a pendant. It is seen as an object and also gives light. It does not replace the other three."]} />
              <Para text={"One downlight grid on one switch gives you a bright ceiling and a flat room. Four layers give you several moods from the same fittings. The cost is more switches and more points to plan."} />
            </Row>
            <Row title={"How should a living room false ceiling be lit?"}>
              <Para first text={"Use a cove for soft light, downlights over the walkways (not over the sofa backs), and spots for art. Mark it all on one drawing before the gypsum or POP closes."} />
              <Para text={"Start with the furniture plan: the sofas, the TV wall, the coffee table and the paths people walk. Centre any tray or ceiling feature on the seating, not on the room. The full order of work is in [ceiling and lighting design](/guides/ceiling-and-lighting-design)."} />
              <Para text={"Then place the three ceiling jobs:"} />
              <Bullets items={["**Cove.** A hidden LED strip in a recess at the edge of the ceiling. It washes the ceiling and makes the room feel calm. Draw the lip, the depth of the recess, the corners and where the driver sits while the ceiling is still open. If you can see the dots from the sofa, the lip is too shallow. Put the cove on its own dimmer. The details are in the [cove lighting guide](/guides/cove-lighting-kerala).", "**Downlights.** Place them from the furniture and the seated eye, not from a grid. Over the walkways they help people move around. Right over the sofa backs, they land in the view of anyone facing that sofa. The lamp should sit deep inside the fitting so it does not glare. See [how to place downlights](/guides/downlight-placement).", "**Spots for art.** A narrow beam on a painting or a textured wall. This is the accent layer, on its own switch."]} />
              <Para text={"A cove carries much of the soft light, so the room needs fewer downlights. Leave an access panel near the drivers. A driver sealed in a closed ceiling means cutting the ceiling when it fails."} />
              <Para text={"So the false ceiling lights for a hall are a cove, downlights and spots, plus a decorative piece hung from the slab."} />
            </Row>
            <Row title={"Where does the fan go, and where does the decorative piece go?"}>
              <Para first text={"Give each one its own point. The fan and the decorative piece both want the centre of the ceiling, so decide which one takes it. The other one moves."} />
              <Para text={"The usual answer: the fan keeps the centre, and the decorative piece goes over the coffee table or the seating group, at least 600 mm clear of the blade tips. The two never share a circuit, because a fan regulator is a speed controller, not a dimmer. Keep downlights out of the fan's sweep too, or the light flickers as the blades pass."} />
              <Para text={"Any hanging piece is fixed to the RCC slab, not to the gypsum or POP. The layouts that work are in [chandelier with a ceiling fan](/guides/chandelier-with-ceiling-fan). How to size and choose the piece itself is in the [living room chandelier guide](/guides/chandelier-for-living-room)."} />
            </Row>
            <Row title={"How should the TV wall be lit?"}>
              <Para first text={"Keep bright fittings from showing in the screen or shining into the viewer's eyes. Use a soft wash behind or beside the TV, on a dimmer."} />
              <Para text={"Sit on the sofa and look at the screen with the lights on. A downlight that shows as a bright dot in the screen is in the wrong place. Move it, or put it on a switch that stays off during TV time."} />
              <Para text={"A soft light behind or beside the TV cuts the contrast between a bright screen and a dark wall. It can come from the cove, a hidden strip in the TV unit, or a wall light at the side. If you can see the lamp from where you sit, it is the wrong fitting. The reasons are in [why downlights glare](/guides/why-downlights-glare). Wall lights for a feature wall are covered in [wall lighting design](/guides/wall-lighting-design)."} />
              <Para text={"The drawback: a TV wall wash needs its own feed point. If the TV unit is built later, tell the carpenter where it is."} />
            </Row>
            <Row title={"Should a living room use track lights?"}>
              <Para first text={"Only if you want to aim light at a wall, or you expect the art or the furniture to move. Track is a rail with heads you can slide and aim. It looks more technical than a downlight, and it is not automatically better or cheaper. Aim the heads at the wall, never at a seated face. The feed and the driver go in before the false ceiling closes. See [track and magnetic track lighting](/guides/track-lighting)."} />
            </Row>
            <Row title={"What colour of light suits a living room?"}>
              <Para first text={"Warm white, for most living rooms. Our [colour of light guide](/guides/colour-of-light) puts warm white at about 2700K to 3000K and recommends it for living rooms. Use 3000K if the room also hosts dinner, and 2700K for a quieter lounge. Cool white is bluer. In a living room it makes timber and skin look grey, and the home can feel like a clinic."} />
              <Para text={"Pick one colour for the whole room, so the cove, the downlights and the decorative piece match. Two whites in one view make the warmer one look dirty and the cooler one look blue. Read the K number on the box, not the words."} />
            </Row>
            <Row title={"How should a living room be switched?"}>
              <Para first text={"Put each layer on its own circuit: cove, downlights, accent spots and the decorative piece. Then build two or three scenes from them."} />
              <Bullets items={["**Everyday evening:** the cove on low, and a reading lamp by the sofa.", "**Guests:** the cove up, the downlights over the walkways, the accent spots and the decorative piece.", "**TV:** the cove dimmed and the soft wash at the TV wall, with the downlights off."]} />
              <Para text={"Put dimmers on the cove and the decorative piece, matched to their LED drivers. The fan keeps its own regulator."} />
              <Para text={"Plan the switch plates with the furniture, so they do not end up behind a sofa or a cabinet."} />
            </Row>
            <Row title={"What changes in a double-height living room?"}>
              <Para first text={"Every choice is harder to undo. A piece in a double-height void is seen from the floor, the stair and the upper landing, so it has to look right from above too."} />
              <Bullets items={["Fix the anchor in the slab at the top of the void. Plan the wiring and the access for cleaning at the same time.", "Keep the bottom of any piece at least 2.1 m above anywhere people walk, and clear of the stair and the handrail.", "A fan on a very high ceiling does little at head height. Wall-mounted fans are worth a look in a tall room.", "Give the landing its own light, instead of borrowed spill from the piece in the void."]} />
              <Para text={"The [chandelier size calculator](/guides/chandelier-size-calculator) gives a starting size, but a void is measured on site. If the stair sits in the void, read [staircase lighting design](/guides/staircase-lighting-design)."} />
            </Row>
            <Row title={"What changes in a Kerala home?"}>
              <Para first text={"Three things change in a Kerala home: damp air, salt air near the coast, and the sit-out."} />
              <Para text={"The monsoon keeps homes damp for months. A living room beside a nalukettu courtyard open to the rain needs weather-rated fittings near the opening. Near the sea, salt air pits untreated brass, iron and mild steel, starting at the screws and joints. Crystal, glass, acrylic and marine-grade stainless hold up. Ask for the finish in writing. The [coastal lighting guide](/guides/coastal-lighting-kerala) sets out what fails first."} />
              <Para text={"Many Kerala halls run into the dining area. Give each end its own ceiling feature and decorative light."} />
              <Para text={"Kerala homes often have a sit-out opening off the living room. Light it as a room of its own, on a switch by the door, in the same warm white as inside. Its points go in before the plaster and the paving."} />
              <Para text={"To see lights in person, the Celestial Lights store in Kannur (Philips Building, 670005) is open Monday to Saturday, 9:30 AM to 8:30 PM. The Kozhikode and Kochi centres are opening soon."} />
            </Row>
            <Row title={"Ready fittings or a custom piece?"}>
              <Para first text={"Most of a living room is lit with ready fittings. For those, [Celestial Lights, our sister store](https://www.celestiallights.in), sells at wholesale best rates, and we can match any quote."} />
              <Para text={"When the room needs a piece nobody stocks, such as an odd void or a picture you saved, Elor designs and makes it. A photo, a render or a sketch is enough to start. Custom pieces usually take 3 to 6 weeks, so order early. See [custom lighting](/customisation)."} />
            </Row>
            <Row title={"What should you do before the ceiling closes?"}>
              <Para first text={"Draw the sofa, the TV wall and the fan. Mark the cove, the downlights, the spots and the anchor. Decide the switches. Then let the false ceiling close."} />
              <Para text={"[Book a lighting consultation](/consultation) with a floor plan and a photo of the room. Design services are free*. For the rest of the house, see [home lighting design](/guides/home-lighting-design)."} />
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
                <details className="faq-item" name="living-room-lighting-design">
                  <summary>{f.q}</summary>
                  <p className="faq-a">
                    <Rich text={f.a} />
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <h2 className="h-lg">Rooms and materials</h2>
          <p className="lede" style={{ marginTop: 16 }}>
            {others.map((item, i) => (
              <span key={item.slug}>
                {i > 0 ? " · " : ""}
                <Link href={`/guides/${item.slug}`} style={{ color: "var(--gold)" }}>
                  {item.crumb}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <RelatedGuides currentSlug="living-room-lighting-design" />
    </>
  );
}
