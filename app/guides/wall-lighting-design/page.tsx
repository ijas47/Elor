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

const TITLE = "Wall Lighting Design for Indian Homes";
const H1 = "Wall lighting design: give every wall light one job";
const CRUMB = "Wall lighting design";
const DESC =
  "Wall lighting design for Indian homes: which wall light does which job, heights and spacing, and why the point goes in before the plaster.";
const PATH = "/guides/wall-lighting-design";
const HERO_IMAGE = "/images/guides/wall-lighting-design/wall-lighting-diagram.webp";
const HERO_ALT =
  "Wall lighting design: a stone wall grazed from above, a picture light, an up-down wall light and a bedside reading light";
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

function BoldPara({ text, first = false }: { text: string; first?: boolean }) {
  return (
    <p style={first ? undefined : { marginTop: 16 }}>
      <Bold text={text} />
    </p>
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

const faqs = [
  { q: "What is the best wall light for a living room?", a: "It depends on the wall. A wall washer suits a flat wall with art. A grazer suits a stone or textured feature wall. A soft wash beside the TV helps with screen glare. Pick by the job, not the look of the fitting." },
  { q: "Should I choose an up-down light or a wall washer?", a: "An up-down light frames one spot, such as a column or the space between two doors. A wall washer lights a whole flat wall evenly. If you want the full wall lit, use a washer." },
  { q: "Can I add a wall light after the wall is painted?", a: "Yes, but it shows. You can run a surface conduit along the wall, or cut a chase, fix it and repaint. Both cost time and mess. Planning the point before the plaster avoids this." },
  { q: "Do wall lights need a separate switch?", a: "Usually, yes. Reading lights need a switch at the bed. Art and niche lights are best on their own switch, so they can stay off in the day. Stair lights need switches at the top and the bottom." },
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
  datePublished: "2026-12-07",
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

export default function WallLightingDesignGuide() {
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
              <Rich text={"Wall lighting design starts with one question: what is this light for? Give each wall light one job, such as marking a turn, lighting a picture, washing a textured wall or lighting a book in bed. Pick the fitting for that job, mark its height on the drawing, and fix the point before the plaster."} />
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"A wall light added after the paint means cutting a finished wall. This guide is for home owners and interior designers anywhere in India who are building or redoing a house. It covers the types of wall light, height and spacing, room by room use, and what the electrician and the mason need from you."} />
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
            <Row title={"What is a wall light for?"}>
              <Para first text={"A wall light earns its place when it does one of four jobs:"} />
              <Bullets items={["**Mark a route or a turn.** A light at a stair landing, a passage corner or a door tells people where to go.", "**Light something on the wall.** A painting, a niche, or a wall with texture such as stone, brick or laterite.", "**Give task light.** Reading in bed, or seeing your face at a mirror.", "**Add a soft layer.** Light on the walls makes a room feel open, so it is not lit only from the ceiling."]} />
              <Para text={"If you cannot name the job, leave the light out. A row of wall lights with no purpose adds switches, wiring and glare, and nothing else."} />
            </Row>
            <Row title={"Types of wall lights and what each one does"}>
              <Para first text={"Choose the type by the job. Each one does something well and fails somewhere."} />
              <Bullets items={["**Up-down light.** Throws light up and down the wall from one fitting, so it frames a wall or a column. Fails when the wall is plain and short, where it just makes two bright marks.", "**Wall washer.** Spreads even light across a flat wall from top to bottom. Good for an art wall or a long gallery wall. Fails when it sits too close to the wall, and you get bright arcs instead of a smooth wash.", "**Grazer.** Sits close to the wall and runs light along the surface, so stone, brick and laterite show their texture. Fails on a flat painted wall, where it shows every bump in the putty.", "**Picture light.** A small light over one frame. Fails on glossy glass or a large canvas, where you see the reflection or a bright top and a dark bottom.", "**Reading or bedside wall light.** Puts light on the page and keeps the ceiling off. Fails when it is set too high or too far back, so the light lands on the pillow.", "**Recessed step or niche light.** Sits inside the wall, low by a stair or in a niche. Fails when the box was not planned, because it needs a cut in the wall.", "**Hidden strip in a niche.** A strip tucked behind the edge of a niche or shelf, washing the back. Fails when you can see the dots, which means the edge is too shallow or there is no cover."]} />
            </Row>
            <Row title={"Wall washing vs wall grazing: which one?"}>
              <Para first text={"Use a washer for a flat wall and a grazer for a rough one."} />
              <Para text={"A washer is set back from the wall, so the light lands evenly from top to bottom. That suits painted walls, wallpaper and walls with art. The setback and the spacing have to agree. Our guide on [how a lighting plan is built](/guides/how-a-lighting-plan-is-built) explains how the wash is checked on the drawing."} />
              <Para text={"A grazer sits close to the wall and lights it at a low angle. Every ridge throws a small shadow, so stone cladding, exposed brick and laterite look deep and rich."} />
              <Para text={"The catch: grazing is honest. On a flat wall it shows every patch, joint and wave in the putty. If the plaster is not perfect, wash it instead."} />
            </Row>
            <Row title={"How high should a wall light be?"}>
              <Para first text={"There is no single right height. It depends on who sees the light and from where. Use these checks on the drawing:"} />
              <Bullets items={["**Hide the source.** From the sofa, the bed or the stair, you should see the light on the wall, not the bright lamp itself.", "**Keep heads and shoulders clear.** In a passage or on a stair, set it where nobody's head will meet it, and keep it shallow.", "**Aim task light at the task.** A bedside light should fall on the page. A mirror light sits at about face height on each side.", "**Line up with the room.** Keep wall lights in one room at one height, unless a stair asks for them to follow the slope."]} />
              <Para text={"Any number your electrician gives is a starting point. Check it against the furniture, the ceiling and the fitting you have chosen. It is not a rule in any building code."} />
            </Row>
            <Row title={"How far apart should wall lights be?"}>
              <Para first text={"Spacing follows the wall and the job, not a fixed gap."} />
              <Bullets items={["On a long wall, keep the lights evenly spaced so the pools of light read as one line.", "Line them up with doors, frames, columns and the centre of the bed or sofa.", "Do not line them up with the switchboard. It is easy for the electrician, but the wall looks wrong for years.", "For a wall wash, the spacing and the setback work as a pair. Change one and you change the other."]} />
            </Row>
            <Row title={"Room by room"}>
              <BoldPara first text={"**Living room.** A soft wash beside or behind the TV cuts the glare between a bright screen and a dark wall. A feature wall of stone or texture suits a grazer. Keep any lamp out of sight from the sofa. See [living room lighting design](/guides/living-room-lighting-design) and [why a downlight glares](/guides/why-downlights-glare)."} />
              <BoldPara text={"**Bedroom.** A wall light on each side of the bed, each on its own switch, lets one person read while the other sleeps. More in [bedroom lighting design](/guides/bedroom-lighting-design)."} />
              <BoldPara text={"**Staircase.** Low lights beside the treads show the edge of each step, and a wall light at the turn marks the landing. See [staircase lighting design](/guides/staircase-lighting-design)."} />
              <BoldPara text={"**Hallway.** Light the walls as well as the floor. A lit end wall, a picture or a niche gives the passage somewhere to look. See [hallway lighting design](/guides/hallway-lighting-design)."} />
              <BoldPara text={"**Bathroom mirror.** Lights on both sides of the mirror beat one light above it. Details are in [bathroom lighting design](/guides/bathroom-lighting-design)."} />
              <BoldPara text={"**Outdoor and sit-out.** An up-down light on the facade grazes the wall and keeps light off the road and the neighbours. The fitting needs the right IP rating for where it sits. See [outdoor lighting](/guides/outdoor-balcony-lighting-kerala) and [IP ratings for outdoor lights](/guides/ip-rating-for-outdoor-lights)."} />
            </Row>
            <Row title={"Plan the point before the plaster"}>
              <Para first text={"The wiring for a wall light goes in while the wall is still open. Before the mason plasters, settle four things for every wall light:"} />
              <Numbered items={["**Which wall, and where on it.** Mark the centre line against the door, frame or bed it lines up with.", "**Box height.** Mark it on the drawing and on the wall, so the electrician and the mason work to the same mark.", "**Which switch.** Bedside lights at the bed. Stair lights at the top and the bottom. Art lights on their own switch.", "**Which dimming group.** Decide which lights dim together, so the wiring runs to the right place."]} />
              <Para text={"Miss this step and the choices are poor. You can run a surface conduit on the finished wall, or cut a chase, fix it and repaint. Both work. Neither looks as clean as a point planned on time."} />
              <Para text={"The order of work for the whole house is in [how a lighting plan is built](/guides/how-a-lighting-plan-is-built)."} />
            </Row>
            <Row title={"What changes in a Kerala home?"}>
              <Para first text={"Kerala homes often have a laterite or stone feature wall, inside or on the facade. These suit grazing. A light run close along laterite shows its texture in a way flat light never does."} />
              <Para text={"Open sit-outs are the other difference. In the monsoon, rain often blows in from one side, so a wall light on a sit-out may need an outdoor rating even under a roof. Check the rating in our [IP ratings guide](/guides/ip-rating-for-outdoor-lights). If the house is near the sea, read [coastal lighting](/guides/coastal-lighting-kerala) before you pick a finish."} />
            </Row>
            <Row title={"Ready wall lights or a plan?"}>
              <Para first text={"If the job is simple, such as two bedside lights or one light by the door, a ready fitting may be all you need. Look for ready wall lights at [Celestial Lights, our sister store](https://www.celestiallights.in), at wholesale best rates, and we can match any quote. For an outdoor wall, ask for the IP rating with the photo."} />
              <Para text={"If you want a wall piece nobody stocks, Elor can make one. A photo, a render or a sketch is enough to start. Custom pieces usually take 3 to 6 weeks, so order early. See [custom lighting](/customisation)."} />
              <Para text={"If the walls are still open, Elor can draw the wall lights with the rest of the house: the type, the height, the switch and the dimming group. The whole-house view is in [home lighting design](/guides/home-lighting-design)."} />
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
                <details className="faq-item" name="wall-lighting-design">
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
          <p className="lede">
            <Rich text={"If your walls are still open, [book a lighting consultation](/consultation) and mark every wall light before the plaster. The first session is free. Design services are free*."} />
          </p>
          <h2 className="h-lg" style={{ marginTop: 40 }}>Related guides</h2>
          <p className="lede" style={{ marginTop: 16 }}>
            <span key="/guides/home-lighting-design">
              {""}<Link href="/guides/home-lighting-design" style={{ color: "var(--gold)" }}>Home lighting design</Link>
            </span>
            <span key="/guides/hallway-lighting-design">
              {" · "}<Link href="/guides/hallway-lighting-design" style={{ color: "var(--gold)" }}>Hallway lighting design</Link>
            </span>
            <span key="/guides/staircase-lighting-design">
              {" · "}<Link href="/guides/staircase-lighting-design" style={{ color: "var(--gold)" }}>Staircase lighting design</Link>
            </span>
            <span key="/guides/how-a-lighting-plan-is-built">
              {" · "}<Link href="/guides/how-a-lighting-plan-is-built" style={{ color: "var(--gold)" }}>How a lighting plan is built</Link>
            </span>
            <span key="/guides">
              {" · "}<Link href="/guides" style={{ color: "var(--gold)" }}>All lighting guides</Link>
            </span>
          </p>
        </div>
      </section>

      <RelatedGuides currentSlug="wall-lighting-design" />
    </>
  );
}
