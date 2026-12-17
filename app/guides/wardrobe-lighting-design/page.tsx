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

const TITLE = "Wardrobe Lighting: Profile and Sensor Light Ideas";
const H1 = "Wardrobe lighting: light the shelves from the front";
const CRUMB = "Wardrobe Lighting Design";
const DESC =
  "Wardrobe lighting ideas for Indian homes: profile lights at the shelf front, a sensor or door switch, a lit dressing mirror, and a drawing for the carpenter.";
const PATH = "/guides/wardrobe-lighting-design";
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
const HERO_IMAGE = "/images/guides/wardrobe-lighting-design/wardrobe-lighting-diagram.webp";
const HERO_ALT =
  "Wardrobe lighting design with profile lights at the shelves and a mirror lit from both sides";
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

const faqs = [
  { q: "What is the best light for inside a wardrobe?", a: "An LED strip in an aluminium profile with a diffuser, placed at the shelf front or along the hanging rail. It gives an even line of light close to the clothes and stays hidden when the door is open." },
  { q: "Should wardrobe lights be warm or cool white?", a: "Match the rest of the bedroom, and keep one colour inside the wardrobe and at the mirror. Good colour rendering matters more than warm or cool, because it decides whether clothes look true." },
  { q: "Can I add a wardrobe profile light later?", a: "Yes, but with limits. On a wardrobe that is already built, a surface profile or strip can be stuck or screwed on, and the cable can be run along an edge. Recessed profiles are much easier before the wardrobe is made, because they need cuts and a hidden cable route." },
  { q: "Do wardrobe lights need a sensor?", a: "No. A hinged wardrobe works well with a door switch. Sensors suit sliding shutters and walk-ins. A walk-in dressing room should also have a wall switch." },
  { q: "What is a wardrobe sensor light?", a: "It is a light that turns on when you open the wardrobe or reach in. It suits sliding shutters and walk-ins, where there is no single hinge for a door switch. The catch: if it is placed badly, it can switch on when you do not want it, or miss you." },
];

const articleSchema = {
  "@type": "Article",
  "@id": `${site.domain}${PATH}#article`,
  headline: TITLE,
  alternativeHeadline: H1,
  description: DESC,
  image: `${site.domain}${HERO_IMAGE}`,
  author: { "@type": "Organization", name: site.name, url: site.domain },
  publisher: {
    "@type": "Organization",
    name: site.name,
    logo: { "@type": "ImageObject", url: `${site.domain}/brand/logo-mark.svg` },
  },
  datePublished: "2026-12-03",
  dateModified: MODIFIED,
  mainEntityOfPage: `${site.domain}${PATH}`,
  inLanguage: "en-IN",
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

const { "@context": _bcContext, ...breadcrumbNode } = breadcrumbSchema([
  { name: "Guides", path: "/guides" },
  { name: CRUMB, path: PATH },
]);

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [articleSchema, breadcrumbNode, faqSchema],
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

export default function WardrobeLightingDesignGuide() {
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
            <p className="lede" style={{ marginTop: 22 }}>
              <Rich text={"Wardrobe lighting design works best from the front and from inside, not from the middle of the room. Put a profile strip at each shelf front or along the hanging rail. Switch it with the door or a sensor. Light the mirror from both sides. Give the carpenter the drawing before the shutters go on."} />
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"This guide is for anyone in India fitting out a bedroom with a carpenter or a modular wardrobe maker. It covers where to put a light in wardrobe shelves and rails, for hinged and sliding wardrobes, lofts, and walk-in dressing rooms. The hard part is getting the channel, the cable and the driver into the wardrobe before the laminate goes on."} />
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
            <Row title={"Why is the inside of a wardrobe always dark?"}>
              <Para first text={"Because the main light is behind you. When you stand at an open wardrobe, the ceiling light throws your own shadow onto the shelves. The more you lean in, the darker it gets."} />
              <Para text={"Deep shelves make it worse. Light from the room reaches the front of a shelf and fades before the back. Dark laminate, wenge or walnut finishes, and dark clothes soak up what is left. So a brighter ceiling light rarely helps. The room gets brighter while the shelf stays dim."} />
              <Para text={"The fix is to bring the light to the clothes: inside the wardrobe, close to what you need to see."} />
            </Row>
            <Row title={"Where should lights go inside a wardrobe?"}>
              <Para first text={"Put the light close to the clothes and hide it from your eyes. These are the usual spots:"} />
              <Bullets items={["**Shelf fronts.** A strip under the front edge of each shelf, aimed back, lights the shelf below all the way to the back wall.", "**The hanging rail.** A strip along or just above the rail lights the shirts and the floor below them. Keep it in front of the rail, so the hangers do not block it.", "**Tall shutters.** Vertical strips at the sides of the carcass light a tall hanging space from top to bottom. They suit wardrobes with few shelves.", "**Drawers.** Only if you want it. A drawer light helps for jewellery or watches, but it adds wiring to a moving part."]} />
              <Para text={"One test covers all of these. Open the door and look in from where you would stand. If you can see the bright dots of the strip, it is in the wrong place or needs a better cover."} />
              <Para text={"You do not need every spot. A small hinged wardrobe may only need one strip at the rail."} />
            </Row>
            <Row title={"Wardrobe lighting ideas by wardrobe type"}>
              <Para first text={"The right wardrobe light depends on how the shutters open. Hinged doors suit a door switch, sliding shutters and walk-ins suit a sensor, and every type is lit at the shelf fronts and the rail."} />
            </Row>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <div className="spec-wrap" style={{ marginTop: 0 }}>
            <table className="spec-table">
              <caption style={{ textAlign: "left", padding: "14px 18px 0", color: "var(--text)" }}>Wardrobe lighting ideas by wardrobe type</caption>
              <thead>
                <tr>
                  <th scope="col">Wardrobe type</th>
                  <th scope="col">Where the light goes</th>
                  <th scope="col">How it switches</th>
                  <th scope="col">One note</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Hinged wardrobe</th>
                  <td>A strip at each shelf front and one at the hanging rail. Vertical side strips if it is a tall hanging space with few shelves.</td>
                  <td>Door switch</td>
                  <td>A small one may only need one strip at the rail. The shutter must close fully, or the light stays on.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Sliding wardrobe</th>
                  <td>Shelf-front strips and a strip at the hanging rail.</td>
                  <td>Motion sensor</td>
                  <td>There is no single hinge to trigger a door switch. A badly placed sensor can miss you.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Walk-in or dressing room</th>
                  <td>Lights over the walkway, in front of the hanging space, plus lit shelves and rails.</td>
                  <td>Motion sensor for the shelves, plus a wall switch</td>
                  <td>Keep one colour of light throughout, and light the mirror from both sides.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Loft and top cabinets</th>
                  <td>A small light inside the loft.</td>
                  <td>Door switch or wall switch</td>
                  <td>A glow on top of the wardrobe is a cove. It only works if the gap above is planned for it.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Glass or profile-frame shutters</th>
                  <td>Strips hidden behind the shelf edge or the side panel.</td>
                  <td>Door switch if hinged, sensor if sliding</td>
                  <td>You can see the lights through the glass, so keep the colour the same on every shelf.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>A wardrobe that is already built</th>
                  <td>Surface strips, stuck or screwed on, with the cable run along an edge.</td>
                  <td>Door switch if hinged, sensor if sliding</td>
                  <td>Recessed profiles are much easier before the wardrobe is made.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <Row title={"What is a wardrobe profile light?"}>
              <Para first text={"A wardrobe profile light is an LED strip inside an aluminium channel with a diffuser on top. The channel holds the strip straight. The diffuser softens the dots into an even line. The profile can be cut into the shelf edge or the side panel, so it sits flush, or fixed on the surface. So when you buy an LED light for wardrobe shelves, ask for the strip, the channel and the diffuser together."} />
              <Para text={"Recessed profiles look neat, but they are carpentry work. Before the laminate goes on, the carpenter needs to know three things:"} />
              <Bullets items={["**Where the channel goes.** Which shelves, which side panels, and how deep the cut is.", "**How the cable runs.** Hidden behind the back panel or inside the carcass, not stapled across a shelf.", "**Where the driver sits.** The driver powers the strip. It needs a spot you can reach later, such as a loft or a panel you can open, not sealed behind a fixed board."]} />
              <Para text={"Ask the electrician to bring a point to the wardrobe while the walls are still open. A point behind a wardrobe is much easier to plan than to add."} />
              <Para text={"The cleanest way is to draw the wardrobe with the rest of the bedroom. Our guide on [how a lighting plan is built](/guides/how-a-lighting-plan-is-built) shows how the drawing comes together."} />
            </Row>
            <Row title={"Wardrobe sensor light or door switch: which one?"}>
              <Para first text={"You have three common ways to switch wardrobe lights:"} />
              <Bullets items={["**Door switch.** Suits hinged doors. The light comes on when you open the shutter and goes off when you close it. This is the simplest choice for most bedrooms.", "**Motion sensor.** Suits sliding shutters and walk-ins, where there is no single hinge to trigger a switch. It turns on when you reach in or walk past.", "**Wall switch.** Suits a walk-in dressing room you spend time in. You choose when it is on."]} />
              <Para text={"There are trade-offs. A door switch needs the shutter to close fully, or the light stays on. A sensor can switch on when you do not want it to, or miss you if it is placed badly. Pick the switching when you draw the wardrobe, because each needs its wire in a different place."} />
            </Row>
            <Row title={"How should a walk-in wardrobe or dressing room be lit?"}>
              <Para first text={"Light it like a small room, with the shelves lit on top. Walk in wardrobe lighting needs:"} />
              <Bullets items={["**General light** that does not cast your shadow on the rail. Lights placed over the walkway, in front of the hanging space, work better than one fitting in the middle.", "**Lit shelves and rails**, as above, so you can see the back of each shelf.", "**A mirror lit from both sides**, so you see your face and clothes without shadows.", "**One colour of light throughout.** Mixed colours make the same shirt look different on the rail and at the mirror."]} />
              <Para text={"Give the dressing room a wall switch even if the shelves use sensors. You will want it on while you get ready."} />
            </Row>
            <Row title={"How should a dressing table mirror light be placed?"}>
              <Para first text={"Light the mirror from either side of your face, not only from above. A light overhead puts shadows under the eyes and chin. Lights on both sides fill those shadows and show you as others see you. This matches the advice in our [bedroom lighting design](/guides/bedroom-lighting-design) and [bathroom lighting design](/guides/bathroom-lighting-design) guides."} />
              <Para text={"Colour matters here too. Choose light with good colour rendering, so a maroon kurta does not look brown and navy does not look black. The numbers to ask for are in [warm white vs cool white: Kelvin, CRI and beam angle](/guides/colour-of-light)."} />
            </Row>
            <Row title={"How do you light lofts, top cabinets and glass shutters?"}>
              <Para first text={"A deep loft is hard to see into. A small light inside, on a door switch or a wall switch, saves you from using a phone torch to find a suitcase."} />
              <Para text={"Some people add a soft glow on top of the wardrobe, against the ceiling. That is a cove, and it works when the gap above the wardrobe is planned for it. The details are in our [cove lighting guide](/guides/cove-lighting-kerala)."} />
              <Para text={"Glass shutters and profile-frame shutters show the inside of the wardrobe. That means you see the lights too. Keep the strips hidden behind the shelf edge or the side panel, and keep the colour the same on every shelf."} />
            </Row>
            <Row title={"What changes in a Kerala home?"}>
              <Para first text={"In Kerala, the humid months and wardrobes kept shut for long stretches are the main concern. Keep the driver where it can be reached and has some air around it, not packed into a sealed box. Ask the electrician for fittings that suit the room."} />
              <Para text={"Lighting will not stop damp or mould. That is a matter of air and ventilation. If your home is near the coast, our guide to [coastal lighting](/guides/coastal-lighting-kerala) covers what lasts in salty, humid air."} />
            </Row>
            <Row title={"Ready fittings or a plan?"}>
              <Para first text={"If the wardrobe is simple, ready profiles and strips may be enough. For ready fittings, talk to [Celestial Lights, our sister store](https://www.celestiallights.in). It offers wholesale best rates and can match any quote."} />
              <Para text={"If the wardrobe is still on paper, Elor can draw its lighting with the rest of the bedroom: the profiles, the cable route, the driver and the switching. The whole-house view is in [home lighting design](/guides/home-lighting-design)."} />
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
                <details className="faq-item" name="wardrobe-lighting-design">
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
            <Rich text={"If the bedroom is still being planned, [book a lighting consultation](/consultation) and draw the wardrobe before the carpenter starts. Design services are free*."} />
          </p>
          <h2 className="h-lg" style={{ marginTop: 40 }}>More guides</h2>
          <p className="lede" style={{ marginTop: 16 }}>
            <span key="https://www.elorlighting.com/guides/bedroom-lighting-design">
              {""}<Link href="/guides/bedroom-lighting-design" style={{ color: "var(--gold)" }}>Bedroom lighting design</Link>
            </span>
            <span key="https://www.elorlighting.com/guides/home-lighting-design">
              {" · "}<Link href="/guides/home-lighting-design" style={{ color: "var(--gold)" }}>Home lighting design</Link>
            </span>
            <span key="https://www.elorlighting.com/guides/how-a-lighting-plan-is-built">
              {" · "}<Link href="/guides/how-a-lighting-plan-is-built" style={{ color: "var(--gold)" }}>How a lighting plan is built</Link>
            </span>
            <span key="https://www.elorlighting.com/guides/colour-of-light">
              {" · "}<Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>Colour of light</Link>
            </span>
            <span key="https://www.elorlighting.com/guides">
              {" · "}<Link href="/guides" style={{ color: "var(--gold)" }}>All lighting guides</Link>
            </span>
          </p>
        </div>
      </section>

      <RelatedGuides currentSlug="wardrobe-lighting-design" />
    </>
  );
}
