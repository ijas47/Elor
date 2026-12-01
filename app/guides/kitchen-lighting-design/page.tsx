import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { guideDates } from "@/lib/guides";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { RelatedGuides } from "@/components/ui/RelatedGuides";
import { guideArticles } from "@/lib/guide-articles";

const TITLE = "Kitchen Lighting Design for Indian Homes";
const H1 = "Kitchen lighting design: the worktop gets its own light";
const CRUMB = "Kitchen Lighting Design";
const DESC =
  "Kitchen lighting design for Indian homes: worktop light on its own switch, island pendant switched apart, no shadow on the counter, finishes that survive steam.";
const PATH = "/guides/kitchen-lighting-design";
const CELESTIAL = "https://www.celestiallights.in";
const OG_IMAGE = "/images/guides/kitchen-lighting-design/apartment-kitchen-task-and-pendant-lighting.webp";
const OG_ALT = "A city-apartment kitchen with under-cabinet task lighting along the worktop and a pendant over the breakfast counter";
const HERO_IMAGE = "/images/guides/kitchen-lighting-design/apartment-kitchen-task-and-pendant-lighting.webp";
const HERO_ALT = "A city-apartment kitchen with under-cabinet task lighting along the worktop and a pendant over the breakfast counter";
const BODY_IMAGE = "/images/guides/kitchen-lighting-design/under-cabinet-worktop-lighting.webp";
const BODY_ALT = "A hidden under-cabinet LED strip lighting a stone kitchen worktop evenly";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const others = guideArticles.filter((item) => item.slug !== "kitchen-lighting-design");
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

const ticks = [
  "Put task light in front of you on the worktop, usually under the wall cabinets.",
  "Switch the island or table pendant apart from the worktop light.",
  "Choose closed fittings and sealed finishes that wipe clean and cope with steam.",
];

const shelfTicks = [
  "A ready pendant that suits a standard island length is bought ready from Celestial Lights.",
  "A linear piece made to your island, or a finish matched to the kitchen, is Elor.",
  "Custom pieces are usually ready in 3 to 6 weeks. We install custom lights and give installation support for everything else. Warranty is up to 5 years.",
  "Kannur is a Celestial Lights store. The Kozhikode store and the Elor experience centre in Kochi are opening soon.",
];

const faqs = [
  {
    q: "What light does a kitchen actually need?",
    a: "A task light on the worktop, on its own switch, a separate pendant or linear piece over the island or the table, and general light for the room. One fitting in the middle of the ceiling does all three badly.",
  },
  {
    q: "Why is my kitchen counter in shadow?",
    a: "The ceiling light is behind you, so your body blocks it. Put light in front of you, under the wall cabinets or close to the wall above the counter.",
  },
  {
    q: "How low should an island pendant hang?",
    a: "High enough that people do not walk into it, and low enough that it lights the top of the island. Measure the ceiling and the island before ordering from a picture.",
  },
  {
    q: "What colour light is best for a kitchen?",
    a: "A clearer neutral white, 4000K, on the worktop task light only, on its own switch. Keep the rest of the kitchen at a warm 3000K, the same as the dining area. Ask for CRI 90 or above where food is judged. The colour of light guide has the table.",
  },
  {
    q: "Will brass survive in a Kerala kitchen?",
    a: "Untreated brass marks in salt air and in steam. A sealed finish, specified for the room, is the condition. The coastal guide covers what fails first.",
  },
  {
    q: "Is the kitchen pendant custom?",
    a: "It can be. For a standard length, ask Celestial Lights. A piece made to the island is designed and built by Elor, usually in 3 to 6 weeks. We install custom lights and give installation support for everything else.",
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
  datePublished: "2026-10-05",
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
    images: [{ url: OG_IMAGE, width: 1600, height: 893, alt: OG_ALT }],
  },
};

export default function KitchenLightingDesignGuide() {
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
              <Rich text={"Kitchen lighting design for an Indian home comes down to three lights on three switches. Task light goes in front of you on the worktop. A pendant or linear piece hangs over the island or the table. General light covers the rest of the room. One light in the middle of the ceiling does all three badly."} />
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"The catch is timing. In a modular kitchen, the wiring for the worktop light has to be in before the wall cabinets go up, and the ceiling points before the false ceiling closes. Below: the three lights, the shadow problem, the modular kitchen, the false ceiling, the island, the work area, finishes, and the dining end."} />
            </p>
          </Reveal>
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
            <Image src={HERO_IMAGE} alt={HERO_ALT} fill priority sizes="(max-width: 760px) 100vw, 760px" />
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <Row title={"What lighting does a kitchen need?"}>
              <Para first text={"Three jobs. Task light on the worktop, where you chop and cook. A pendant or linear piece over the island or the table, which is as much about how the room looks as what it lights. And general light, so the floor, the cupboards, and the corners are visible."} />
              <Para text={"Each goes on its own switch. One fitting in the middle of the ceiling tries to do all three and does none of them well. Good lighting design for a kitchen starts by giving each job its own light and its own circuit. How the circuits are grouped across a whole house is set out in [how a lighting plan is built](/guides/how-a-lighting-plan-is-built)."} />
            </Row>
            <Row title={"Why do I cook in my own shadow?"}>
              <Para first text={"Because the light is behind you. A ceiling light in the middle of the kitchen sits behind anyone facing the counter, so their head and shoulders throw a shadow onto the board."} />
              <Para text={"The fix is light in front of you: a strip or fitting under the wall cabinets, or downlights set close to the wall above the counter and aimed at the worktop. Keep the lamp out of direct view from where people stand. The reasons are in [why downlights glare](/guides/why-downlights-glare)."} />
              <Para text={"Not every counter has wall cabinets above it. Over a window at the sink, or an open wall with shelves, use downlights close to the wall and aimed at the counter. The light still lands in front of you."} />
              <Para text={"For a work surface, colour rendering matters, because you are judging food. The numbers to agree are in [Kelvin, CRI, and beam](/guides/colour-of-light)."} />
              <figure style={{ marginTop: 24, marginBottom: 0 }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "4 / 3",
                    borderRadius: 18,
                    overflow: "hidden",
                  }}
                >
                  <Image src={BODY_IMAGE} alt={BODY_ALT} fill sizes="(max-width: 760px) 100vw, 480px" />
                </div>
              </figure>
            </Row>
            <Row title={"How is a modular kitchen lit?"}>
              <Para first text={"Decide the light with the cabinet drawings, not after the cabinets arrive. In modular kitchen lighting, most of the work is hidden inside the carpentry, so the carpenter and the electrician need the same drawing."} />
              <Para text={"Under cabinet lights come first. The wiring has to reach the underside of the wall cabinets before they are fixed. The strip or fitting needs a lip or a channel so it is not seen from the dining table. If the backsplash is glossy tile or polished stone, ask how the fitting will reflect in it. A bright line reflected in the splashback is a glare of its own."} />
              <Para text={"Lights inside tall units or glass-front cabinets are an extra. Add them only if you ask for them. Each one needs a wire routed through the carcass, so it has to be on the drawing before the units are made."} />
              <Para text={"Then the switches. Put the general light switch near the kitchen entry, so you can light the room as you walk in. Put the worktop switch at the counter, close to the hob, not by the door. The island pendant gets its own switch too."} />
              <Para text={"The honest drawback: a modular kitchen is hard to change later. If the wire for the under-cabinet strip was missed, the fix is a cable run along the outside of the cabinet or opening up the carcass. Neither looks as clean as planning it on paper first."} />
            </Row>
            <Row title={"What goes in a kitchen false ceiling?"}>
              <Para first text={"General light, placed in front of the counter, not behind the cook. Set the ceiling points close to the wall above the worktop, so the light falls on the counter and not on the back of your head."} />
              <Para text={"Keep fittings clear of the chimney or hood line. Steam and grease rise there, and a fitting crowded against the hood is hard to reach and hard to clean. Keep the lamp up inside a deep fitting so it does not glare, keep spots out of the fan's sweep, and leave a way to reach each driver. Where each downlight goes against the counters is in [the downlight placement guide](/guides/downlight-placement)."} />
              <Para text={"A cove can carry the soft general light, so the ceiling needs fewer spots. It is still general light. It does not replace the worktop light, and it needs its own switch."} />
              <Para text={"A track over a long kitchen run is another option, because the heads can be aimed at the worktop. Its feed and driver go in before the ceiling closes; see [track lighting](/guides/track-lighting)."} />
              <Para text={"The kitchen is one of the first rooms to close up in a build, so mark its ceiling points early. If an island pendant is planned, its fixing goes into the slab while the ceiling is still open. The whole ceiling, room by room, is in [ceiling and lighting design](/guides/ceiling-and-lighting-design)."} />
            </Row>
            <Row title={"How should an island pendant be hung?"}>
              <Para first text={"High enough that nobody walks into it, and low enough that it lights the top of the island rather than the ceiling. A linear piece follows the length of the island, not a photograph of someone else's kitchen."} />
              <Para text={"Measure the island and the ceiling first, and check the drop with the [size calculator](/guides/chandelier-size-calculator). Put it on a dimmer, if the fitting supports one, for the hours when nobody is cooking and the kitchen is part of the living space."} />
              <Para text={"The fixing for a heavier piece goes into the slab, not the false ceiling. The [false-ceiling guide](/guides/false-ceiling-chandelier-weight) explains why."} />
            </Row>
            <Row title={"Do I need separate lighting in a work area or second kitchen?"}>
              <Para first text={"Yes. Many homes have a work area or a second kitchen behind the main one, where the heavy cooking happens. It is a common layout in Kerala houses. That space wants plain, bright task light over the stove and the counter, with fittings that can be wiped down."} />
              <Para text={"If it is semi-open to the outside, or the wash area is outdoors, treat the fittings as outdoor ones. The [IP rating guide](/guides/ip-rating-for-outdoor-lights) sets out which rating to ask for."} />
            </Row>
            <Row title={"Which kitchen light finishes survive steam and humidity?"}>
              <Para first text={"Closed fittings that wipe clean, in finishes that are sealed. A kitchen is wiped down and sees steam and oil every day. On the Kerala coast it is also humid for months, and the salt air works on metal."} />
              <Para text={"Untreated brass and bare iron mark, and open fittings collect grease. Choose closed or easily wiped fittings near the stove, and ask for the finish in writing. What fails first near the sea is in the [coastal guide](/guides/coastal-lighting-kerala)."} />
              <Para text={"A brass piece, if that is the finish you want, is specified on the [brass page](/guides/brass-chandelier). Glass and acrylic clean differently from crystal; the comparison is in [crystal, glass, and acrylic](/guides/crystal-vs-glass-chandelier), and the cleaning routine is in [how to clean a crystal chandelier](/guides/how-to-clean-a-crystal-chandelier)."} />
            </Row>
            <Row title={"How should the dining area next to the kitchen be lit?"}>
              <Para first text={"As its own space. In many Indian homes the dining table sits between the kitchen and the living room. Hang a pendant or a small chandelier over the table, sized to the table rather than the room, on its own switch and ideally a dimmer."} />
              <Para text={"Keep the colour of light the same in the kitchen and the dining area, so food looks the same on the counter and on the plate. The full plan is in the [dining room lighting design guide](/guides/dining-room-lighting-design), and the [living room guide](/guides/chandelier-for-living-room) covers the room beside it."} />
            </Row>
            <Row title={"Can a kitchen have a ceiling fan and pendants?"}>
              <Para first text={"Yes, with care. A fan over the stove disturbs a gas flame, and a fan close to a pendant sets it swinging. Give the fan its own point away from both, and keep downlights out of its blade sweep. The layouts are in [chandelier with a ceiling fan](/guides/chandelier-with-ceiling-fan)."} />
            </Row>
            <Row title={"Should a kitchen pendant be ready-made or custom?"}>
              <Para first text={"Buy ready if a standard length suits your island. For ready fittings, ask [Celestial Lights, our sister store](https://www.celestiallights.in), for wholesale best rates. We can match any quote."} />
              <Para text={"When the island is an unusual length, or the finish has to match the cabinets, send a picture and the measurements and Elor makes the piece. A made piece takes longer than buying ready. The process, with the timeline and what drives the cost, is on [custom chandeliers](/customisation)."} />
              <Para text={"If the kitchen is still being designed, decide the light with the cabinet drawings, because the strip under the wall cabinets needs wiring before the cabinets go up. [Book a lighting consultation](/consultation) and the kitchen is planned with the rest of the house. Design services are free*. The whole-house plan is in [home lighting design](/guides/home-lighting-design)."} />
            </Row>
          </div>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">Shelf, or made for the room</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <ul className="check-list" style={{ marginTop: 28 }}>
              {shelfTicks.map((t) => (
                <li key={t.slice(0, 28)}>
                  <span className="tick">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="cta-ctas" style={{ marginTop: 30 }}>
              <MagneticButton href="/customisation" variant="gold">
                Send a picture <span className="arr">→</span>
              </MagneticButton>
              <MagneticButton href={CELESTIAL} variant="ghost" external>
                See the range <span className="arr">→</span>
              </MagneticButton>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="form-note" style={{ marginTop: 18 }}>
              Want the plan before the piece?{" "}
              <Link href="/consultation" style={{ color: "var(--gold)" }}>
                Book a consultation
              </Link>
              . What a custom piece costs is in the{" "}
              <Link href="/guides/chandelier-pricing-guide" style={{ color: "var(--gold)" }}>
                pricing guide
              </Link>
              .
            </p>
          </Reveal>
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
                <details className="faq-item" name="kitchen-lighting-design">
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

      <RelatedGuides currentSlug="kitchen-lighting-design" />
    </>
  );
}
