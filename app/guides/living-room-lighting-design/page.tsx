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
  "Living room lighting design for Indian homes: layers, cove, downlights, the fan, and 10 ideas for the living hall. Warm white, 2700K to 3000K.";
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

const faqs = [
  {
    q: "What is living room light design?",
    a: "Living room light design is the plan for the lights in a living room or living hall. It sets three layers: general light from a cove or a few downlights, task light where people read, and accent light on a wall or painting, plus a chandelier if you want one. It uses warm white, 2700K to 3000K, and places each light from the sofa, the TV wall and the fan, each on its own switch.",
  },
  {
    q: "What is the best lighting for a living room?",
    a: "Layers on separate switches: a soft general light such as a cove, task light where people read, an accent on a wall or art, and one decorative piece if you want one. Place them around the seating and the fan, not in a grid. Use warm white for most living rooms.",
  },
  {
    q: "How many lights does a living room need?",
    a: "There is no fixed number. Count by layer: one cove for soft light, downlights over the walkways, a reading lamp by the sofa, a spot for each painting or feature wall, and one decorative piece if you want it. A cove means you need fewer downlights.",
  },
  {
    q: "What colour temperature suits a living room?",
    a: "Warm white, about 2700K to 3000K. Use 3000K if the room also hosts dinner and 2700K for a quieter lounge. Cool white makes timber and skin look grey in a living room.",
  },
  {
    q: "Which false ceiling lights suit a hall?",
    a: "A cove or profile light at the edge for soft light, downlights over the walkways and deep enough to hide the lamp, spots for art, and a decorative piece fixed to the slab. Draw all of them before the gypsum or POP closes.",
  },
  {
    q: "Can I use only a chandelier in the living room?",
    a: "No. A chandelier or jhumar is the decorative layer. It does not replace the soft light, the reading light or the accent light. You also do not need one: a living room can work well without it. If you want one, give it its own point away from the fan, fix it to the slab, and put it on its own switch.",
  },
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
  datePublished: "2026-12-01",
  dateModified: MODIFIED,
  mainEntityOfPage: { "@id": `${site.domain}${PATH}#webpage` },
};

const faqSchema = {
  "@type": "FAQPage",
  "@id": `${site.domain}${PATH}#faq`,
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
  })),
};

const webPageSchema = {
  "@type": "WebPage",
  "@id": `${site.domain}${PATH}#webpage`,
  url: `${site.domain}${PATH}`,
  name: `${TITLE} | ${site.name}`,
  description: DESC,
  breadcrumb: { "@id": `${site.domain}${PATH}#breadcrumb` },
};

const { "@context": _bcContext, ...breadcrumbs } = breadcrumbSchema([
  { name: "Guides", path: "/guides" },
  { name: CRUMB, path: PATH },
]);

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    articleSchema,
    webPageSchema,
    faqSchema,
    {
      "@type": breadcrumbs["@type"],
      "@id": `${site.domain}${PATH}#breadcrumb`,
      itemListElement: breadcrumbs.itemListElement,
    },
  ],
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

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
              <Rich text={"Light a living room in three layers: general light from a cove or a few downlights, task light where people read, and accent light on a wall or painting. A chandelier is an optional fourth layer. Use warm white, 2700K to 3000K. Place each light from the sofa, the TV wall and the fan, on its own switch."} />
            </p>
            <p style={{ marginTop: 24 }}><strong>In short</strong></p>
            <Bullets items={["**Layers:** general, task and accent light, plus one decorative piece if you want one. Each goes on its own switch.", "**Colour:** warm white, 2700K to 3000K, the same for every light in the room.", "**Ceiling lights:** place downlights over the walkways and from the seating, not in a grid, and keep them out of the fan's sweep.", "**Fan and chandelier:** the fan usually keeps the centre. The decorative piece goes over the seating, at least 600 mm clear of the blade tips, fixed to the slab.", "**Switching:** separate circuits for the cove, the downlights, the spots and the decorative piece, so you can set two or three scenes."]} />
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"The Indian living room, often called the hall or the living hall, does a lot of jobs. Guests sit there, the TV is there, and the fan runs for much of the year. One row of downlights on one switch cannot do all of that."} />
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"Living room light design, or living hall light design, is the plan that covers all of those jobs. It decides which lights go where, and which switch turns each one on."} />
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"This guide covers living room lighting design in order: the layers, the false ceiling, the fan, the TV wall and the switches. Then come 10 living room lighting ideas, a short section for small rooms, and what changes in a Kerala home. It is for homes anywhere in India."} />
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
              <Para first text={"Three working layers, each on its own switch, plus a decorative piece if you want one. None of them can stand in for the others."} />
              <Bullets items={["**General light.** A soft light to cross the room and talk by. Usually a cove, sometimes with a few downlights.", "**Task light.** Light where people read: a lamp beside the sofa, or a spot over a desk. It is brighter, and it goes off when the reading stops.", "**Accent light.** A narrow beam on the thing the room is about: a painting, a stone wall, a shelf.", "**Decorative piece.** A chandelier or a pendant. It is seen as an object and also gives light. It does not replace the other three."]} />
              <Para text={"One downlight grid on one switch gives you a bright ceiling and a flat room. Layers give you several moods from the same fittings. The cost is more switches and more points to plan."} />
            </Row>
            <Row title={"How should a living room false ceiling be lit?"}>
              <Para first text={"Use a cove for soft light, downlights over the walkways (keep them off the sofa backs), and spots for art. Mark it all on one drawing before the gypsum or POP closes."} />
              <Para text={"Start with the furniture plan: the sofas, the TV wall, the coffee table and the paths people walk. Centre any tray or ceiling feature on the seating, not on the room. The full order of work is in [ceiling and lighting design](/guides/ceiling-and-lighting-design)."} />
              <Para text={"Then place the three ceiling jobs:"} />
              <Bullets items={["**Cove.** A hidden LED strip in a recess at the edge of the ceiling. It washes the ceiling and makes the room feel calm. Draw the lip, the depth of the recess, the corners and where the driver sits while the ceiling is still open. If you can see the dots from the sofa, the lip is too shallow. Put the cove on its own dimmer. The details are in the [cove lighting guide](/guides/cove-lighting-kerala).", "**Downlights.** Place them from the furniture and the seated eye, not from a grid. Over the walkways they help people move around. Right over the sofa backs, they land in the view of anyone facing that sofa. The lamp should sit deep inside the fitting so it does not glare. See [how to place downlights](/guides/downlight-placement).", "**Spots for art.** A narrow beam on a painting or a textured wall. This is the accent layer, on its own switch."]} />
              <Para text={"A cove carries much of the soft light, so the room needs fewer downlights. Leave an access panel near the drivers. A driver sealed in a closed ceiling means cutting the ceiling when it fails."} />
              <Para text={"So the false ceiling lights for a hall are a cove, downlights and spots, plus a decorative piece hung from the slab."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"What does a living room lighting layout look like?"}</h3>
              <Para text={"A living room lighting layout is one drawing that shows every light, the fan and every switch, placed from the furniture. It is the same drawing you mark before the ceiling closes. On it you can check four things:"} />
              <Bullets items={["The cove runs along the ceiling edge, with its driver and an access panel shown.","Downlights sit over the walkways, not over the sofa backs, and outside the fan's sweep.","The fan keeps the centre, and the decorative piece hangs over the seating, clear of the blades.","Each layer has its own switch, and the switch plates are not behind a sofa or a cabinet."]} />
              <Para text={"The drawback: a layout drawn from the room size alone, before the sofas are placed, usually has to be redone."} />
            </Row>
            <Row title={"Where does the fan go, and where does the decorative piece go?"}>
              <Para first text={"Give each one its own point. The fan and the decorative piece both want the centre of the ceiling, so decide which one takes it. The other one moves."} />
              <Para text={"The usual answer: the fan keeps the centre, and the decorative piece goes over the coffee table or the seating group, at least 600 mm clear of the blade tips. The two never share a circuit, because a fan regulator is a speed controller, not a dimmer. Keep downlights out of the fan's sweep too, or the light flickers as the blades pass."} />
              <Para text={"Any hanging piece is fixed to the RCC slab, not to the gypsum or POP. Here is [why a false ceiling cannot carry the weight](/guides/false-ceiling-chandelier-weight). The layouts that work are in [chandelier with a ceiling fan](/guides/chandelier-with-ceiling-fan). How to size and choose the piece itself is in the [living room chandelier guide](/guides/chandelier-for-living-room)."} />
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
            <Row title={"Living room lighting ideas"}>
              <Para first text={"Ten ideas you can take from the plan above. Pick the ones that suit your room. Few living rooms need all ten."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"1. A cove glow for the soft light"}</h3>
              <figure style={{ marginTop: 14, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 2",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <Image src="/images/guides/cove-lighting-kerala/kerala-living-room-cove-lighting.webp" alt={"Living room lighting idea: warm cove light washing a tray ceiling over teak seating and laterite walls"} fill sizes="(max-width: 760px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              </figure>
              <Para text={"A hidden strip in the ceiling edge washes the whole ceiling. It is the calm light for most evenings, on its own dimmer. Hide the strip behind a deep enough lip, or the dots show from the sofa."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"2. Deep downlights over the walkways"}</h3>
              <figure style={{ marginTop: 14, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 2",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <Image src="/images/guides/downlight-placement/deep-recessed-downlight.webp" alt={"Living room lighting idea: a deep recessed downlight with the lamp hidden inside, beside a wooden fan blade"} fill sizes="(max-width: 760px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              </figure>
              <Para text={"Set downlights over the paths people walk, with the lamp deep inside the fitting. You see the light on the floor, not a bright dot in the ceiling."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"3. A pendant over the centre table, with the fan in the middle"}</h3>
              <figure style={{ marginTop: 14, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 2",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <Image src="/images/guides/chandelier-with-ceiling-fan/pendant-and-ceiling-fan.webp" alt={"Living room lighting idea: a black pendant over a seating area, clear of the ceiling fan blades"} fill sizes="(max-width: 760px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              </figure>
              <Para text={"Let the fan keep the centre of the ceiling. Hang the pendant over the coffee table, at least 600 mm clear of the blade tips, on its own point and its own switch."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"4. A narrow beam on a painting or a stone wall"}</h3>
              <figure style={{ marginTop: 14, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 2",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <Image src="/images/guides/colour-of-light/beam-of-light-on-plaster-wall.webp" alt={"Living room lighting idea: a narrow beam of warm light on a plaster wall and the edge of a painting"} fill sizes="(max-width: 760px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              </figure>
              <Para text={"One spot on the thing the room is about. It is the accent layer, so it gets its own switch and stays off when you do not need it."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"5. Track heads aimed at a feature wall"}</h3>
              <figure style={{ marginTop: 14, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 2",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <Image src="/images/guides/track-lighting/ceiling-track-lighting-dining-room.webp" alt={"Living room lighting idea: ceiling track heads aimed at a laterite feature wall"} fill sizes="(max-width: 760px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              </figure>
              <Para text={"Use track where you want to aim light at a wall, or where the art may move. Point the heads at the wall, never at a face on the sofa. The drawback: track looks more technical than a downlight."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"6. Separate switches for three scenes"}</h3>
              <figure style={{ marginTop: 14, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 2",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <Image src="/images/guides/how-a-lighting-plan-is-built/layered-living-room-lighting.webp" alt={"Living room lighting idea: a cove, downlights, a pendant over the coffee table and a wash on a stone wall, each a separate layer"} fill sizes="(max-width: 760px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              </figure>
              <Para text={"Cove, downlights, spots and the decorative piece each on their own circuit. That gives you an everyday evening, a guest scene and a TV scene from the same lights."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"7. A piece that looks right from above in a double-height hall"}</h3>
              <figure style={{ marginTop: 14, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 2",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <Image src="/images/guides/false-ceiling-chandelier-weight/chandelier-from-recessed-ceiling-tray.webp" alt={"Living room lighting idea: a chandelier in a double-height living room, seen from the upper gallery"} fill sizes="(max-width: 760px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              </figure>
              <Para text={"In a double-height void, the piece is seen from the floor, the stair and the upper landing. Fix the anchor in the top slab, and plan the wiring and the cleaning access at the same time."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"8. A jhumar as the decorative piece"}</h3>
              <figure style={{ marginTop: 14, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 2",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <Image src="/images/guides/chandelier-for-living-room/living-room-crystal-chandelier.webp" alt={"Living room lighting idea: a crystal jhumar over a seating group in a tall living hall"} fill sizes="(max-width: 760px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              </figure>
              <Para text={"A jhumar is the everyday Indian word for a chandelier. In the living hall it is the decorative layer: over the seating, off the fan, fixed to the slab. How to pick and size one is in our [living room chandelier guide](/guides/chandelier-for-living-room)."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"9. Two ceiling features for a hall that runs into the dining area"}</h3>
              <figure style={{ marginTop: 14, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 2",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <Image src="/images/guides/colour-of-light/warm-living-dining-light.webp" alt={"Living room lighting idea: a living and dining room in warm light, with a glowing cove and a brass pendant"} fill sizes="(max-width: 760px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              </figure>
              <Para text={"Many halls open straight into the dining area. Give each end its own ceiling feature and its own decorative light, so neither end is lit from the wrong place. The dining end is covered in our [dining room lighting design guide](/guides/dining-room-lighting-design)."} />
              <h3 style={{ marginTop: 24, fontSize: "1.05rem" }}>{"10. A sit-out lit as its own room"}</h3>
              <figure style={{ marginTop: 14, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 2",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <Image src="/images/guides/coastal-lighting-kerala/coastal-villa-sit-out-lighting.webp" alt={"Living room lighting idea: a sit-out at dusk with up-down wall lights and a downlight under the roof overhang"} fill sizes="(max-width: 760px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              </figure>
              <Para text={"If a sit-out opens off the living room, light it on its own switch by the door, in the same warm white as inside. Its points go in before the plaster and the paving."} />
            </Row>
            <Row title={"Small living room lighting"}>
              <Para first text={"The same layers work in a small room. You just need fewer fittings. Three rules:"} />
              <ol style={{ marginTop: 16, paddingLeft: 20 }}>
                <li style={{ marginTop: 8 }}><Bold text={"**Let the cove do the soft light.** A cove carries much of the general light, so you need fewer downlights in a small ceiling."} /></li>
                <li style={{ marginTop: 8 }}><Bold text={"**Read by a lamp, not by the ceiling.** A lamp beside the sofa gives reading light where it is needed and goes off when the reading stops."} /></li>
                <li style={{ marginTop: 8 }}><Bold text={"**Skip the chandelier if the fan needs the centre.** A living room can work well without a decorative piece. If you want one, it still needs its own point clear of the fan."} /></li>
              </ol>
              <Para text={"The drawback: a small room has fewer good spots for each point, so draw the sofa and the TV first. Then check from the sofa that no downlight shows in the screen."} />
            </Row>
            <Row title={"What changes in a double-height living room?"}>
              <Para first text={"Every choice is harder to undo. A piece in a double-height void is seen from the floor, the stair and the upper landing, so it has to look right from above too."} />
              <Bullets items={["Fix the anchor in the slab at the top of the void. Plan the wiring and the access for cleaning at the same time.", "Keep the bottom of any piece at least 2.1 m above anywhere people walk, and clear of the stair and the handrail.", "A fan on a very high ceiling does little at head height. Wall-mounted fans are worth a look in a tall room.", "Give the landing its own light, instead of borrowed spill from the piece in the void."]} />
              <Para text={"The [chandelier size calculator](/guides/chandelier-size-calculator) gives a starting size, but a void is measured on site. If the stair sits in the void, read [staircase lighting design](/guides/staircase-lighting-design)."} />
            </Row>
            <Row title={"Living hall lighting in Kerala homes: what is different?"}>
              <Para first text={"Four things change in a Kerala home: damp air, salt air near the coast, a fan that runs most of the year, and the sit-out."} />
              <Para text={"**Damp air.** The monsoon keeps homes damp for months. A living room beside a nalukettu courtyard open to the rain needs weather-rated fittings near the opening."} />
              <Para text={"**Salt air.** Near the sea, salt air pits untreated brass, iron and mild steel, starting at the screws and joints. Crystal, glass, acrylic and marine-grade stainless hold up. Ask for the finish in writing. The [coastal lighting guide](/guides/coastal-lighting-kerala) sets out what fails first."} />
              <Para text={"**Fans and POP ceilings.** With the fan on for much of the year, plan the ceiling around it: the fan keeps its own point, and downlights stay out of its sweep. Gypsum or POP is a finish, so any hanging light still goes to the RCC slab."} />
              <Para text={"**Hall and dining in one.** Many Kerala halls run into the dining area. Give each end its own ceiling feature and decorative light."} />
              <Para text={"**The sit-out.** Kerala homes often have a sit-out opening off the living room. Light it as a room of its own, on a switch by the door, in the same warm white as inside."} />
              <Para text={"To see lights in person, the Celestial Lights store in Kannur (Philips Building, Kannur 670005) is open Monday to Saturday, 9:30 AM to 8:30 PM. The Kozhikode and Kochi centres are opening soon."} />
            </Row>
            <Row title={"Ready fittings or a custom piece?"}>
              <Para first text={"Most of a living room is lit with ready fittings. For those, [Celestial Lights, our sister store](https://www.celestiallights.in), sells at wholesale best rates, and we can match any quote."} />
              <Para text={"When the room needs a piece nobody stocks, such as an odd void or a picture you saved, Elor designs and makes it. A photo, a render or a sketch is enough to start. Custom pieces usually take 3 to 6 weeks, so order early. See [custom lighting](/customisation)."} />
            </Row>
            <Row title={"What should you do before the ceiling closes?"}>
              <Para first text={"Draw the sofa, the TV wall and the fan. Mark the cove, the downlights, the spots and the anchor. Decide the switches. Then let the false ceiling close."} />
              <Para text={"[Book a lighting consultation](/consultation) with a floor plan and a photo of the room, or read how our [lighting designer](/lighting-designer) service works. Design services are free*. For the rest of the house, see [home lighting design](/guides/home-lighting-design)."} />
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
