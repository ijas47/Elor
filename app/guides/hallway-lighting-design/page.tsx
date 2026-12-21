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

const TITLE = "Hallway Lighting Design: Corridor and Foyer Ideas";
const H1 = "Hallway lighting design: light the walls as well as the floor";
const CRUMB = "Hallway Lighting Design";
const DESC =
  "Hallway lighting design for Indian homes: corridor lighting fixtures that light the walls, two-way switching, a foyer piece and a low night light.";
const PATH = "/guides/hallway-lighting-design";
const HERO_IMAGE = "/images/guides/hallway-lighting-design/hallway-lighting-diagram.webp";
const HERO_ALT =
  "Diagram of a hallway with wall lights spaced evenly along one wall, small ceiling lights and a switch at each end";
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
const others = guideArticles.filter((item) => item.slug !== "hallway-lighting-design");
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

const ticks = [
  "Light the walls and the end of the passage, not only the floor.",
  "Space the fittings along the whole length, and switch them from both ends.",
  "Keep one colour of light with the rooms on either side, and add a low light for night.",
];

const faqs = [
  {
    q: "What is the best light for a hallway?",
    a: "Light that reaches the walls, spaced along the full length, with the lamp hidden from someone walking toward it. Add a lit end wall, two-way switching and a low night light.",
  },
  {
    q: "How far apart should hallway lights be?",
    a: "There is no single number. Spacing depends on the fitting, the ceiling and the other lights. Aim for no dark gaps between pools of light. The downlight placement guide shows how to set them.",
  },
  {
    q: "Should hallway lights be warm or cool?",
    a: "Match the rooms the hallway joins. In most homes that means warm white, so a door never opens onto a different white.",
  },
  {
    q: "Can I use a chandelier in a foyer?",
    a: "Yes, if the height allows. Keep the bottom at least 2.1 m above where people walk, fix it to the slab, not the false ceiling, and size it to the space. A double-height foyer is measured on site.",
  },
  {
    q: "Which hallway lighting fixtures are best for a narrow passage?",
    a: "Use slim fittings that do not stick out, such as shallow wall lights set at a height nobody's head will meet. In a very tight passage where any wall fitting takes space, a slim ceiling fitting is often the better choice.",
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
  datePublished: "2026-11-30",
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

export default function HallwayLightingDesignGuide() {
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
            <ul className="check-list" style={{ marginTop: 28 }}>
              {ticks.map((t) => (
                <li key={t}>
                  <span className="tick">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="lede" style={{ marginTop: 22 }}>
              <Rich text={"Hallway lighting design comes down to a few clear moves. Light the walls as well as the floor. Space fittings evenly along the passage instead of putting one in the middle. Keep the same colour of light as the rooms it joins. Switch it from both ends, and give it a low setting for night."} />
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"A corridor, an entrance foyer and the passage to the bedrooms are often left to the end of the plan. Then they get one bright point in the ceiling and feel like a tunnel. This guide covers which hallway lighting fixtures suit each space, where they go, how to switch them, and what to do about colour, art and the foyer."} />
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
            <Row title={"What makes a hallway look dark even with lights on?"}>
              <Para first text={"Light that falls only on the floor. A row of downlights pointing straight down leaves bright pools on the tiles and dark walls between them. The eye reads a space by its walls and ceiling, so the passage still feels dim, even when the floor is bright."} />
              <Para text={"The second cause is glare. In a room you sit down and look across. In a corridor you walk toward each fitting, so you look up into it at an angle, one lamp after another. If the lamp sits near the mouth of the fitting, you see it. The fix is a deeper fitting that holds the lamp up out of view, as set out in [why downlights glare](/guides/why-downlights-glare)."} />
            </Row>
            <Row title={"Where should corridor lighting fixtures go?"}>
              <Para first text={"Along the full length, evenly, with light reaching the walls. One fitting in the middle of a long corridor leaves both ends dark, and those ends are where the doors are."} />
              <Para text={"Three things help most:"} />
              <Bullets items={["**Even spacing.** Set the fittings along the passage so there are no dark gaps between pools of light. How far apart they go depends on the fitting, the ceiling and the other lights. The [downlight placement guide](/guides/downlight-placement) covers how to set them, so this guide does not repeat it.", "**Light toward the walls.** Fittings set closer to the walls, or wall lights, put light on the surfaces you see. A middle line of downlights mostly lights the floor.", "**A lit end wall.** Light the wall at the far end. It gives the corridor a destination. A picture or a niche there makes a good target."]} />
              <Para text={"Mark the points before the plaster and the false ceiling close. Moving a wall point later means cutting a finished wall."} />
            </Row>
            <Row title={"How should a narrow or low-ceiling passage be lit?"}>
              <Para first text={"With slim fittings that do not stick out, and light that washes the walls or the ceiling."} />
              <Para text={"In a narrow passage, a wall light can work well, but keep it shallow so a shoulder or a bag does not catch it. Set it at a height nobody's head will meet. The drawback is width: in a very tight passage, any fitting on the wall takes space, so a ceiling fitting may be the better choice."} />
              <Para text={"If the passage has a false ceiling, a cove line can give a soft wash along its length. A cove is good for a calm wash in a passage, but it is not the only light a space needs. It also has to be drawn before the gypsum or POP closes, with a lip that hides the strip. The details are in [cove lighting](/guides/cove-lighting-kerala)."} />
              <Para text={"A low ceiling rules out anything that hangs."} />
            </Row>
            <Row title={"How is an entrance foyer different?"}>
              <Para first text={"The foyer is the first thing a guest sees, and it is where people stop and take off their shoes. So it can carry a decorative piece if the height allows."} />
              <Para text={"If the foyer is tall, or opens into a double-height space, a chandelier or a pendant can work there. Size it to the space, not to a photo. Keep the bottom at least 2.1 m above the floor where people walk, and higher if the foyer is a busy route. In a double-height foyer, the drop is set by the space and measured on site. The [chandelier size calculator](/guides/chandelier-size-calculator) gives a starting range."} />
              <Para text={"Any hanging piece is fixed to the slab, not to a gypsum or POP false ceiling. That anchor has to go in before the ceiling closes."} />
              <Para text={"Keep a switch right by the front door, so nobody walks into a dark foyer to find the light."} />
            </Row>
            <Row title={"Hallway lighting ideas for corridors, passages and foyers"}>
              <Para first text={"Pick the fitting to match the width, ceiling height and use of the passage. Light the walls as well as the floor, and plan switching from both ends before the plaster closes."} />
            </Row>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <div className="spec-wrap" style={{ marginTop: 0 }}>
            <table className="spec-table">
              <thead>
                <tr>
                  <th scope="col">Space</th>
                  <th scope="col">Fixtures that suit it</th>
                  <th scope="col">One note</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Long corridor</th>
                  <td>Evenly spaced ceiling fittings set closer to the walls, or wall lights along the run, plus a light on the far end wall</td>
                  <td>Use deep fittings so the lamp stays hidden as you walk, and wire two-way switching from both ends.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Narrow passage</th>
                  <td>Shallow wall lights that do not stick out, or slim ceiling fittings in a very tight passage</td>
                  <td>Keep wall fittings clear of shoulders, bags and head height.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Low-ceiling passage</th>
                  <td>Slim ceiling fittings and shallow wall lights</td>
                  <td>A low ceiling rules out anything that hangs.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Passage with a false ceiling</th>
                  <td>A cove wash along the length, paired with main fittings</td>
                  <td>Draw the cove lip before gypsum or POP closes, because a cove alone is not the only light a space needs.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Entrance foyer</th>
                  <td>A chandelier or pendant if the height allows, sized to the space</td>
                  <td>Keep the bottom at least 2.1 m above the floor, fix it to the slab rather than gypsum or POP, and put a switch by the front door.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Passage to the bedrooms (night route)</th>
                  <td>A small light near the floor or a dim, warm light along the path on its own switch</td>
                  <td>An optional sensor can turn it on at night, if it is aimed so it does not trigger by mistake.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <Row title={"How should a hallway be switched?"}>
              <Para first text={"From both ends. A passage has a door or a room at each end, so it needs two-way switching: you switch the light on where you enter and off where you leave."} />
              <Para text={"Then add a low night setting on its own switch. The passage to the bedrooms and the bathroom gets used at night, often half asleep. A small light near the floor, or a dim light along the path, lets someone walk to the bathroom without turning on the main light. Keep it warm and dim. The [bedroom lighting guide](/guides/bedroom-lighting-design) gives the same advice for the path from the bed, and it matters most where an elderly parent sleeps."} />
              <Para text={"A sensor is an option for that night light, so it comes on as someone steps out. The trade-off: a sensor in the wrong spot can switch on when you do not want it, or switch off while someone is still in the passage. Plan where it looks."} />
              <Para text={"If the passage leads to the stair, the landing is part of the same route. Its lights and switches are in the [staircase lighting design guide](/guides/staircase-lighting-design)."} />
            </Row>
            <Row title={"What colour of light suits a hallway?"}>
              <Para first text={"The same colour as the rooms it connects. A corridor joins rooms, so you see it next to them every time a door opens. A warm bedroom that opens onto a cold white corridor looks like two different houses."} />
              <Para text={"Agree one colour of light for the whole house, and use it in the passages too. The Kelvin numbers to agree are in the [colour of light guide](/guides/colour-of-light)."} />
            </Row>
            <Row title={"How do you light art, niches and wall finishes in a hallway?"}>
              <Para first text={"A long hallway wall is often the best place in the house for a picture or a niche. Give it its own light. A picture light over a single frame, or a wall washer along a gallery wall, lights the art and the passage at the same time. The types, heights and spacing are in [wall lighting design](/guides/wall-lighting-design)."} />
              <Para text={"Textured walls, such as stone, exposed brick or a rough plaster, show more when light grazes across them from close to the wall. Flat light from the middle of the ceiling hides that texture."} />
              <Para text={"The catch: art lights and wall washers need their points planned early, and they add switches. Put them on their own switch so they can be off during the day."} />
            </Row>
            <Row title={"What changes in a Kerala home?"}>
              <Para first text={"Many Kerala homes have passages that open onto a courtyard, a nalukettu or a sit-out. Those edges see damp air for months in the monsoon. A passage open to the sky on one side is treated like outdoors, and the fittings there need a weather rating. The numbers are in [IP rating for outdoor lights](/guides/ip-rating-for-outdoor-lights)."} />
              <Para text={"Near the coast, salt air marks untreated brass and iron. Pick metal finishes for a coastal house on purpose, not from a dry showroom. The [coastal lighting guide](/guides/coastal-lighting-kerala) sets out what lasts."} />
            </Row>
            <Row title={"Ready fittings or a custom piece?"}>
              <Para first text={"Most hallways only need ready fittings, which you can buy from [Celestial Lights, our sister store](https://www.celestiallights.in), at wholesale best rates. We can match any quote."} />
              <Para text={"A foyer is where a custom piece can earn its place, if the space has the height or a shape no ready piece fits. Send a photo, a render or a sketch, and Elor designs and makes the piece to the space. A made piece takes longer than buying ready, so order it early. How custom work runs is on [custom chandeliers](/customisation)."} />
              <Para text={"If the wiring and ceiling are still open, plan the passages with the rooms. [Book a lighting consultation](/consultation) and the hallway is drawn with the rest of the house. Design services are free*. The whole-house plan is in the [home lighting design guide](/guides/home-lighting-design)."} />
              <Para text={"Kannur is a Celestial Lights store, open Monday to Saturday, 9:30 AM to 8:30 PM. The Kozhikode store and the Elor experience centre in Kochi are opening soon."} />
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
                <details className="faq-item" name="hallway-lighting-design">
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

      <RelatedGuides currentSlug="hallway-lighting-design" />
    </>
  );
}
