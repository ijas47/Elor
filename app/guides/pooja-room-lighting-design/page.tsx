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

const TITLE = "Pooja Room Lighting Ideas: Lights for the Mandir";
const H1 = "Pooja room lighting ideas: soft on the deity, warm in the room";
const CRUMB = "Pooja Room Lighting Design";
const DESC =
  "Pooja room lighting ideas for Indian homes: warm white on the deity, a backlit jaali, a profile light in the unit, and the diya kept brightest.";
const PATH = "/guides/pooja-room-lighting-design";
const HERO_IMAGE = "/images/guides/pooja-room-lighting-design/pooja-room-lighting-hero-diagram.webp";
const HERO_ALT =
  "Pooja room lighting diagram: soft light on the deity from the front, a glow behind it and the lamp as the brightest point";
const { updated: UPDATED } = guideDates(PATH);
const { modified: MODIFIED } = guideDates(PATH);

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

function Numbered({ items }: { items: string[] }) {
  return (
    <ol style={{ marginTop: 16, paddingLeft: 20, listStyle: "decimal" }}>
      {items.map((item) => (
        <li key={item.slice(0, 24)} style={{ marginTop: 8 }}>
          <Bold text={item} />
        </li>
      ))}
    </ol>
  );
}

function SubHead({ title }: { title: string }) {
  return <h3 style={{ marginTop: 28, fontSize: 20 }}>{title}</h3>;
}

function Figure({
  src,
  alt,
  caption,
  ratio,
  svg = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  ratio: string;
  svg?: boolean;
}) {
  return (
    <figure style={{ marginTop: 16, marginBottom: 0 }}>
      <div
        style={{
          position: "relative",
          aspectRatio: ratio,
          borderRadius: 14,
          overflow: "hidden",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized={svg}
          sizes="(max-width: 760px) 100vw, 480px"
          style={{ objectFit: "contain" }}
        />
      </div>
      {caption ? (
        <figcaption style={{ marginTop: 8, fontSize: 14, fontStyle: "italic", color: "var(--text)" }}>
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function Idea({ title, src, alt }: { title: string; src: string; alt: string }) {
  return (
    <>
      <SubHead title={title} />
      <figure style={{ marginTop: 14, marginBottom: 0 }}>
        <div
          style={{
            position: "relative",
            aspectRatio: "3 / 2",
            borderRadius: 14,
            overflow: "hidden",
          }}
        >
          <Image src={src} alt={alt} fill sizes="(max-width: 760px) 100vw, 480px" />
        </div>
      </figure>
    </>
  );
}

const faqs = [
  { q: "Which light is best for a pooja room?", a: "A warm white light, 2700K to 3000K, aimed at the deity from the front or the sides, with a hidden strip or backlight behind the idol. Puja room lights work best when the diya stays the brightest thing in the room." },
  { q: "Should the light be above the idol?", a: "A bright light straight above shadows the face and shines in your eyes. Many families prefer soft light from the side or the ceiling edge instead. Ask the family first." },
  { q: "Can I use LED strip lights in a mandir?", a: "Yes, in an aluminium profile with a diffuser so no dots show. Wire it to a switch, keep the driver reachable, and keep the strip away from the lamp flame." },
  { q: "Warm white or cool white for a pooja room?", a: "Warm white. Cool white makes brass and flowers look flat and looks blue next to an oil lamp. Use one warm white for every light in the room." },
  { q: "Which profile light is best for a pooja room?", a: "A warm white LED strip, 2700K to 3000K, in an aluminium profile with a diffuser. Put it on its own switch, keep the driver reachable, and keep the strip away from the lamp flame." },
  { q: "How should lights be set in a pooja room?", a: "Make the lamp brightest, the deity next and the room softest. Use one warm white for every light, and add a dimmer for evening prayers." },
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
  datePublished: "2026-12-10",
  dateModified: MODIFIED,
  inLanguage: "en-IN",
  about: "Pooja room lighting",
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

export default function PoojaRoomLightingDesignGuide() {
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
            <p className="lede" style={{ marginTop: 22 }}>
              <Rich text={"Good pooja room lighting is soft and warm. Light the deity from the front or the sides so the face has no shadow, with nothing bright straight above the idol. Use warm white, 2700K to 3000K. Let the diya stay the brightest point, and plan the wiring before the ceiling or the mandir unit is made."} />
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <strong>In short</strong>
            </p>
            <Bullets items={["Aim light at the deity's face from the front or the sides, not straight down.", "Use one warm white, 2700K to 3000K, for every light in the room.", "Hide a strip or a backlight in the unit for a soft glow behind the deity.", "Keep the diya the brightest thing, and keep fittings away from its flame and smoke.", "Give each light its own switch, and plan it before the carpenter starts."]} />
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"This guide is for families anywhere in India, and their interior designers, planning a pooja room, a wooden mandir unit or a pooja corner. It covers where light falls, its colour, and when to plan it. Temple lighting design for a public temple is a bigger job; this page stays with the home. Customs differ, so where a tradition decides where a light goes, follow the family."} />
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
            <Row title={"Where should the light fall in a pooja room?"}>
              <Para first text={"On the deity's face, from the front or the sides. A downlight straight above the idol lights the crown, and the brow and nose throw shadows over the eyes and mouth. Light from the front at a low angle, or from two sides, fills the face evenly. It also keeps glare off you: in prayer you look up at the deity, and a bright lamp above it lands in your eyes."} />
              <Figure
                src="/images/guides/pooja-room-lighting-design/pooja-room-light-direction.svg"
                alt="Line diagram comparing light from the front and from both sides with light straight above the idol"
                caption="Light from the front or the sides reaches the face. A light straight above leaves shadows and can shine in your eyes."
                ratio="1200 / 680"
                svg
              />
              <Para text={"Many families prefer the area lit softly from the side or the ceiling edge, with no fitting directly above the idols. Ask the family before any point is fixed."} />
              <Para text={"A simple order helps: the lamp brightest, the deity next, the room softest."} />
            </Row>
            <Row title={"What colour of light suits a pooja room?"}>
              <Para first text={"Warm white, 2700K to 3000K. Brass lamps, flowers and the flame itself are warm colours, and warm light shows them as they are. Cool white makes brass and flowers look flat, and next to an oil lamp it looks blue."} />
              <Para text={"Use one warm white for every fitting, so the strip, the spot and the pendant match. Two whites in one view look wrong: the warmer looks dirty, the cooler looks blue. Read the K number on the box, because \"warm white\" can mean 2700K or 3000K. Our guide to [warm white vs cool white](/guides/colour-of-light) explains the difference and how true colours look under each."} />
            </Row>
            <Row title={"Pooja room lighting ideas: 8 ways to light the mandir"}>
              <Para first text={"Eight ideas, from simplest to most planned. A small pooja corner may need only two."} />
              <Idea title={"1. A backlit jaali or panel behind the deity"} src={"/images/guides/pooja-room-lighting-design/pooja-room-backlit-jaali.webp"} alt={"Pooja room lighting idea: backlit jaali panel behind the deity"} />
              <Para text={"A carved jaali, a cut wooden panel or a frosted sheet behind the idol, with a strip hidden behind it. The glow outlines the deity, so pair it with a small front light. A backlit jaali needs depth behind the panel for the light to spread. If you see dots through the pattern, the strip is too close or needs a diffuser. Leave a way to reach the driver."} />
              <Idea title={"2. A hidden strip under the shelf"} src={"/images/guides/pooja-room-lighting-design/pooja-room-strip-under-shelf.webp"} alt={"Pooja room lighting idea: hidden LED strip in a profile under the shelf"} />
              <Para text={"A strip under the front edge of a shelf, aimed back, lights the shelf below to the back wall. Set it in an aluminium profile with a diffuser. Polished brass acts like a mirror, and a bare strip shows in it as a row of dots."} />
              <Idea title={"3. A small spot on the deity"} src={"/images/guides/pooja-room-lighting-design/pooja-room-spot-on-deity.webp"} alt={"Pooja room lighting idea: small spot aimed at the deity's face from the front"} />
              <Para text={"One small, narrow-beam fitting aimed at the face from the front, in the ceiling a little ahead of the unit or on its top front edge. Pick one with the lamp set deep inside, so you do not see the bright point while you pray. Keep it gentle: a strong spot outshines the lamp."} />
              <Idea title={"4. A cove around a small false ceiling"} src={"/images/guides/pooja-room-lighting-design/pooja-room-cove-false-ceiling.webp"} alt={"Pooja room lighting idea: cove light around a small false ceiling"} />
              <Para text={"A small dropped ceiling with a cove light in its edge washes the ceiling with a calm glow. A cove light in a pooja room is a mood light, so pair it with a light on the deity. The lip, the strip and the driver are covered in our [cove lighting guide](/guides/cove-lighting-kerala)."} />
              <Idea title={"5. A small brass pendant or chandelier"} src={"/images/guides/pooja-room-lighting-design/pooja-room-brass-pendant.webp"} alt={"Pooja room lighting idea: small brass pendant hung to the side of the idol"} />
              <Para text={"Brass is already the material of the lamps in most pooja rooms. Keep the piece small, warm and low, to the front or side of the idol, not over it. Smoke and oil settle on it, so pick one you can reach and wipe. Finishes and how to choose one are in our [brass chandelier guide](/guides/brass-chandelier)."} />
              <Idea title={"6. Wall lights on either side of the door"} src={"/images/guides/pooja-room-lighting-design/pooja-room-wall-lights-door.webp"} alt={"Pooja room lighting idea: wall lights on either side of the pooja room door"} />
              <Para text={"In a separate pooja room, a pair of small wall lights by the door frames the entrance and lights the floor in front of it. Keep them dimmer than the light on the deity. See our [wall lighting design guide](/guides/wall-lighting-design) for more on placing these lights."} />
              <Idea title={"7. A dimmer for the evening prayer"} src={"/images/guides/pooja-room-lighting-design/pooja-room-dimmer-evening.webp"} alt={"Pooja room lighting idea: dimmer turning the lights down for the evening prayer"} />
              <Para text={"Mornings need light to clean and set out flowers. Evenings need the room to go quiet around the lamp. Put the spot and the strip on a dimmer. Not every LED driver dims, so ask for a dimmable driver and a dimmer that matches it."} />
              <Idea title={"8. Keep the diya the brightest point"} src={"/images/guides/pooja-room-lighting-design/pooja-room-diya-brightest.webp"} alt={"Pooja room lighting idea: the diya as the brightest point with the room lit softly"} />
              <Para text={"This last idea needs no new fitting. Light the lamp one evening with everything else on. If the flame looks weak, turn the rest down."} />
            </Row>
            <Row title={"Where should you put a profile light in a pooja room?"}>
              <Para first text={"A profile light for a pooja room can go under a shelf, behind a panel, around the ceiling or inside the mandir unit. It is an LED strip set in a channel. Choose the spot by what you want to light."} />
              <Bullets items={["**Under the front edge of a shelf:** aim the strip back to light the shelf below.", "**Behind a jaali or panel:** the strip shines through or around the carving.", "**Around a small dropped ceiling:** the strip gives the ceiling a soft glow.", "**Along the inside edge of a mandir unit:** the strip runs under the top or down the sides, out of direct view."]} />
              <Para text={"Always set the strip in an aluminium profile with a diffuser. The diffuser spreads the light, so no dots show in polished brass. Use warm white, 2700K to 3000K, to match the rest of the room."} />
              <Para text={"Give each profile light its own switch. Put the driver, the small box that powers the strip, where you can reach it later. Keep the strip away from the lamp flame and the smoke above it."} />
              <Para text={"A profile light behind the deity will not light the face by itself. Add a small front light if the face looks dark. Plan the profile before the carpenter finishes the unit, because adding one later usually means cutting into the wood."} />
              <Para text={"Our guide to [cove and LED profile lighting](/guides/cove-lighting-kerala) covers ceiling coves. A strip inside a mandir unit works like one in a wardrobe, and our [wardrobe lighting design guide](/guides/wardrobe-lighting-design) shows how to brief the carpenter for it."} />
            </Row>
            <Row title={"Which fancy lights work well in a pooja room?"}>
              <Para first text={"A small brass pendant or lantern, a jaali lantern, or a pair of small wall lights by the door can work in a pooja room. Keep any fancy light small and warm. Hang a pendant or lantern to the front or side of the idol, never over it."} />
              <Figure
                src="/images/guides/pooja-room-lighting-design/pooja-room-amber-glass-pendant.webp"
                alt="A pendant light with an amber glass drop-shaped shade and gold-coloured metal fittings"
                caption="An amber glass pendant with gold-coloured metal fittings."
                ratio="1200 / 1706"
              />
              <Para text={"A jaali lantern throws a pattern of light through its cut-outs. On a heavily carved wall, that pattern can look busy. Whatever you choose, hang or fix it where you can reach it to wipe off smoke and oil. Keep it away from the flame itself."} />
              <Para text={"Ready fittings are at [Celestial Lights](https://www.celestiallights.in) at wholesale best rates. If you want a piece in a size or finish you cannot find, Elor can make it from a photo. See our [customisation page](/customisation) for how that works."} />
              <Para text={"For help with hanging height, read our [pendant lights guide](/guides/pendant-lights-guide). If you are thinking of a small brass chandelier, compare finishes in our [brass chandelier guide](/guides/brass-chandelier)."} />
            </Row>
            <Row title={"How do you light a pooja corner or mandir unit in a small flat?"}>
              <Para first text={"In a flat, the pooja space is often a wooden mandir unit or a corner shelf, and the light goes inside it. Pooja unit lighting works like a wardrobe: a strip under the top shelf or down the sides, in a profile set into the wood. The channel, cable and driver go in before the laminate. Our [wardrobe lighting guide](/guides/wardrobe-lighting-design) shows how to brief the carpenter."} />
              <Para text={"Wire the lights to a switch, not a plug. An extension board and loose cords in a wooden unit sit close to oil and an open flame. Fire and heat need care:"} />
              <Bullets items={["Keep strips, drivers, wires and fabric shades away from the lamp flame and the line of smoke above it."]} />
              <Bullets items={["Do not put a fitting directly over the oil lamp. Heat, smoke and oil collect on it."]} />
              <Bullets items={["Leave some open space above the lamp so the heat can escape."]} />
              <Bullets items={["Switch off at the breaker before you clean any fitting."]} />
              <Para text={"The drawback: a unit with built-in lights is hard to change later."} />
            </Row>
            <Row title={"When should you plan the pooja room lights?"}>
              <Para first text={"Plan them before the ceiling or the unit is made. Most pooja room lighting problems are wires in the wrong place. Plan in this order:"} />
              <Numbered items={["Decide where the idol and the lamp will sit.", "Mark each light: the spot, the strip, the backlight and any wall lights.", "Run the wiring inside the unit before the laminate goes on, and in the ceiling before it closes.", "Put the driver where you can reach it later, such as a panel you can open, not sealed behind a fixed board.", "Fit the switches by the door, one for each light.", "Agree one warm white for the whole room."]} />
              <Para text={"The same order works for every room, as set out in [how a lighting plan is built](/guides/how-a-lighting-plan-is-built), and the pooja room sits inside the whole-house plan in our [home lighting design guide](/guides/home-lighting-design)."} />
              <SubHead title={"A note for Kerala homes"} />
              <Para text={"Many Kerala homes light a brass oil lamp, the nilavilakku, at dusk. Let it stay the main light, with electric light as support. In a humid room, choose fittings suited to damp, as our [coastal and humid climate guide](/guides/coastal-lighting-kerala) explains."} />
            </Row>
            <Row title={"Should you buy ready fittings or have a piece made for the room?"}>
              <Para first text={"Most pooja rooms need only a warm white strip in a profile, a small warm spot and perhaps a small pendant, all of them ready fittings. Ready fittings are at [Celestial Lights, our sister store](https://www.celestiallights.in), at wholesale best rates. Check the range for the size and colour you need."} />
              <Para text={"If you want a brass pendant or small chandelier in a size, shape or finish you cannot find, Elor can make it from a photo, a render or a sketch. The steps are on our [customisation page](/customisation). We install custom lights and give installation support for everything else."} />
              <Para text={"To plan the pooja room with the rest of the house, a [lighting designer](/lighting-designer) can take on the whole job. Design services are free*."} />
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
                <details className="faq-item" name="pooja-room-lighting-design">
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
          <h2 className="h-lg">How can you plan your pooja room lighting?</h2>
          <p className="lede" style={{ marginTop: 16 }}>
            <Rich text={"Tell us about the room, the unit and where the lamp sits. The first session is free, at your site or on video. [Book a consultation](/consultation)."} />
          </p>
        </div>
      </section>

      <RelatedGuides currentSlug="pooja-room-lighting-design" />
    </>
  );
}
