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

const TITLE = "Bedroom Lighting Design for Indian Homes";
const H1 = "Bedroom lighting design: keep the lamp out of the eyes";
const CRUMB = "Bedroom Lighting Design";
const DESC =
  "Bedroom lighting design for Indian homes: no bright lamp in sight of the pillow, reading light on its own switch, and a ceiling plan drawn before it closes.";
const PATH = "/guides/bedroom-lighting-design";
const CELESTIAL = "https://www.celestiallights.in";
const OG_IMAGE = "/images/guides/bedroom-lighting-design/bedroom-dome-pendant.webp";
const OG_ALT = "A bedroom with a black ribbed dome pendant lighting the desk beside the bed";
const HERO_IMAGE = "/images/guides/bedroom-lighting-design/bedroom-dome-pendant.webp";
const HERO_ALT = "A bedroom with a black ribbed dome pendant lighting the desk beside the bed";
const BODY_IMAGE = "/images/guides/bedroom-lighting-design/bedside-reading-lights.webp";
const BODY_ALT = "A bedroom with wall-mounted reading lights on both sides of the bed and a soft ceiling cove";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const others = guideArticles.filter((item) => item.slug !== "bedroom-lighting-design");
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
  "Keep any bright lamp out of sight of someone lying in bed.",
  "Put reading light at the bedside, on its own switch.",
  "Draw the ceiling plan, with the fan point and any ceiling piece, before the false ceiling closes.",
];

const shelfTicks = [
  "A ready bedside light, sconce, or bedroom pendant that suits the room is bought ready from Celestial Lights.",
  "A piece matched to a low ceiling, a vault, or the headboard is designed and made by Elor.",
  "Custom pieces are usually ready in 3 to 6 weeks. We install custom lights and give installation support for everything else. Warranty is up to 5 years.",
  "Kannur is a Celestial Lights store. The Kozhikode store and the Elor experience centre in Kochi are opening soon.",
];

const faqs = [
  {
    q: "What is the best lighting for a bedroom?",
    a: "Three layers, each on its own switch: a low general light that dims, a reading light at the bedside, and a soft wash on a wall or the headboard. Keep the colour warm, and keep any bright lamp out of sight of the pillow.",
  },
  {
    q: "Where should a bedroom chandelier hang?",
    a: "Clear of the pillow line, and clear of a ceiling fan if the room has one. Over the foot of the bed or the open floor is the usual place. The size calculator checks the drop against the ceiling height.",
  },
  {
    q: "Why not a downlight above the bed?",
    a: "Someone lying in bed looks straight up at it, so it glares. Put ceiling lights over the walkway instead, and keep reading light at the side on its own switch.",
  },
  {
    q: "Can a bedroom have both a fan and a chandelier?",
    a: "Yes, on separate points with their own anchors. The fan usually takes the centre, and the decorative piece goes over the foot of the bed or the open floor, clear of the blades.",
  },
  {
    q: "Can I use a jhumar in a bedroom?",
    a: "Yes. A jhumar light for a bedroom is a chandelier, so the same rules apply. Hang it over the foot of the bed or the open floor, clear of the fan, and fix it to the slab, not the false ceiling. The [living room chandelier guide](/guides/chandelier-for-living-room) explains what people mean by a jhumar.",
  },
  {
    q: "What colour of light belongs in a bedroom?",
    a: "Warm, and the same family as the rest of the house. Kelvin, CRI, and beam are the three numbers to agree before a fitting is ordered.",
  },
  {
    q: "Can the bedroom light be made for the room?",
    a: "Yes. If a ready fitting suits the room, buy it ready from Celestial Lights. A piece made for the ceiling or the headboard is Elor, usually in 3 to 6 weeks. We install custom lights and give installation support for everything else.",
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
    images: [{ url: OG_IMAGE, width: 1600, height: 2400, alt: OG_ALT }],
  },
};

export default function BedroomLightingDesignGuide() {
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
              <Rich text={"Bedroom lighting design for an Indian home starts at the pillow and works outwards. Keep any bright lamp out of sight of someone lying in bed. Put reading light at the bedside on its own switch. Keep the ceiling piece dimmable and well apart from the fan. Use warm light, and choose finishes that will cope with the humidity."} />
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"Most bedrooms go wrong in one of two ways: a downlight right over the pillow, or one bright fitting in the middle doing every job. Good lighting design for a bedroom splits those jobs up. Below: the layers, the false ceiling, the fan, the bedside, the night path, the wardrobe, damp air, and the choice between ready and custom."} />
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
            <Row title={"What lighting does a bedroom need?"}>
              <Para first text={"Three layers, each on its own switch. A low general light lets you move around the room and can be turned right down. A bedside light is for reading. It switches without anything else, so one person can read while the other sleeps. A soft wash on a wall or the headboard gives the room depth without putting a lamp in anyone's eyes. A decorative piece, if there is one, sits on top of these, not instead of them."} />
              <Para text={"Keep the colour warm and consistent with the rest of the house, so the corridor and the bedroom do not clash at night. The numbers to agree before ordering anything are in [Kelvin, CRI, and beam](/guides/colour-of-light)."} />
            </Row>
            <Row title={"Why should there be no downlight over the bed?"}>
              <Para first text={"Because the bed is where people lie on their backs and look straight up. A downlight above the pillow is the one fitting in the house that will always be seen directly. Put the ceiling lights over the walkway and the wardrobe instead. Choose fittings with the lamp set back, so it stays hidden from most angles."} />
              <Para text={"Why some downlights glare and others do not is explained in [why downlights glare](/guides/why-downlights-glare). How to set each downlight against the furniture, rather than in a grid, is in [the downlight placement guide](/guides/downlight-placement)."} />
            </Row>
            <Row title={"How should a bedroom false ceiling be lit?"}>
              <Para first text={"Bedroom ceiling lighting design is the same three jobs as any false ceiling, placed around the bed. A cove gives the soft wash. Downlights mark the walkway and the wardrobe. A ceiling piece, if there is one, is the thing people notice. Each goes on its own circuit, so the room can be bright for getting ready and soft at night."} />
              <Para text={"Start with the bed on the drawing, not a grid. Mark the pillow end, the wardrobe, the dressing mirror, and the path to the door and the bathroom. The downlights go over the walkway and in front of the wardrobe, never over the pillow. Keep them out of the fan's sweep. A spot in that path flickers as the blades pass."} />
              <Para text={"A cove suits a bedroom well. It washes the ceiling with a calm glow, so the room needs fewer spots. Put the cove on its own dimmer, and it can carry a quiet evening by itself. Lie on the bed and look up. If you can see the dots of the strip, the lip is too shallow or the profile has no diffuser. A cove is not enough on its own, though. You still want the bedside lights for reading and light at the wardrobe."} />
              <Para text={"The fan point and any ceiling piece go on the same drawing. The fan usually takes the centre. The ceiling piece goes over the foot of the bed or the open floor, and its anchor goes into the slab."} />
              <Para text={"All of this is drawn before the gypsum or POP closes. The carpenter needs the lip height, the depth of the recess, and where the driver sits, with a way to reach it later. Once the boards are up, moving a downlight or changing a cove means cutting the ceiling."} />
              <Para text={"There is a catch. A false ceiling lowers the room, and a deep fitting that hides its lamp needs more space above the board. Choose the fittings first, so the ceiling is only as deep as it has to be. The cove detail is in the [cove lighting guide](/guides/cove-lighting-kerala), and how the whole ceiling fits together is in [ceiling and lighting design](/guides/ceiling-and-lighting-design)."} />
            </Row>
            <Row title={"Can a bedroom have a chandelier and a ceiling fan?"}>
              <Para first text={"Yes, if each has its own point. In Kerala the bedroom fan often runs all night for much of the year, so the fan usually takes the centre of the room. The chandelier or pendant goes elsewhere. Over the foot of the bed or the open floor is common. It should sit far enough away that the blades never reach it and the moving air does not set it swaying. The usual layouts are in [chandelier with a ceiling fan](/guides/chandelier-with-ceiling-fan)."} />
              <Para text={"A low ceiling wants a short drop or a piece that sits close to the ceiling. Check the drop against the ceiling height with the [size calculator](/guides/chandelier-size-calculator) before choosing from a photograph."} />
            </Row>
            <Row title={"Where should reading lights and switches go?"}>
              <Para first text={"At the bed. A wall light or a pendant on each side is the usual answer. Place it so the light falls on the page, not on the pillow next to it. Each side gets its own switch within reach of the bed. It also helps to be able to switch off the main room light from the bed."} />
              <Para text={"Decide this while the walls are open. Moving a point after the plaster and paint are done is a much bigger job."} />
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
            <Row title={"How should the way to the bathroom be lit at night?"}>
              <Para first text={"With a low light, not the main one. A small fitting near the floor along the path from the bed to the bathroom door does the job. So does a dim light just inside the bathroom. Either lets someone get up at night without waking the room or their own eyes."} />
              <Para text={"This matters most in a bedroom for an elderly parent, where a missed step in the dark is the real risk. Put it on a switch by the bed, or on a sensor if you prefer, and keep it warm and dim."} />
              <Para text={"A child's room follows the same rule with one addition: a dimmable general light. The room can then be bright for play and homework and almost dark at bedtime. Keep any fitting a child might reach or swing at out of the way, and fix it to the slab, not the false ceiling."} />
            </Row>
            <Row title={"How do I light a wardrobe and a dressing area?"}>
              <Para first text={"From the front, not from above. A light over the middle of the room leaves the inside of a wardrobe in shadow. A mirror lit from above puts shadows under the eyes. A light inside the wardrobe that comes on with the door shows what is on the shelves. Light on either side of the dressing mirror shows colours as they are. Choose good colour rendering for the mirror. The numbers are in the [colour-of-light guide](/guides/colour-of-light) linked above. The full plan for the shelves, the switching and the mirror is in [wardrobe lighting design](/guides/wardrobe-lighting-design)."} />
            </Row>
            <Row title={"How does humidity affect bedroom lighting?"}>
              <Para first text={"Bedrooms often have an attached bathroom, and in a Kerala monsoon that bathroom stays damp for months. Fittings near the bathroom door should be chosen for damp air. So should fittings in a bedroom that opens onto a balcony or a nalukettu courtyard. Metal finishes matter too. Untreated brass and iron mark near the coast. The [coastal guide](/guides/coastal-lighting-kerala) sets out what fails first, and [IP ratings](/guides/ip-rating-for-outdoor-lights) explains what the numbers on a bathroom fitting mean."} />
              <Para text={"If you want a material that feels calmer than crystal in a bedroom, the [wooden chandelier guide](/guides/wooden-chandelier) and the [brass guide](/guides/brass-chandelier) cover what to ask for."} />
            </Row>
            <Row title={"Can a false ceiling hold a bedroom chandelier?"}>
              <Para first text={"No. A bedroom piece can be lighter than a stair cascade and still be too heavy for gypsum or POP. POP carries no load. Gypsum on a GI frame takes only a light fitting of a few kilograms, at a framing intersection. A chandelier is anchored into the RCC slab above."} />
              <Para text={"The fixing goes into the slab while the false ceiling is still open, and the cove and the spots are wired at the same time. If the ceiling is already finished, it can still be opened at the mounting point and made good, but that is extra work. The sequence is in the [false-ceiling guide](/guides/false-ceiling-chandelier-weight)."} />
            </Row>
            <Row title={"How do I keep a bedroom chandelier clean?"}>
              <Para first text={"A fan running every night carries dust onto the piece, and crystal shows it most. Before buying, check that someone can reach the piece from a stable platform without leaning over the bed. The routine, with the power off at the breaker, is in [how to clean a crystal chandelier](/guides/how-to-clean-a-crystal-chandelier)."} />
            </Row>
            <Row title={"Should a bedroom light be ready-made or custom?"}>
              <Para first text={"Buy ready if a ready piece suits the ceiling height and the space by the bed. Measure first, and compare the piece with your room, not with a photograph. Ready fittings are at [Celestial Lights, our sister store](https://www.celestiallights.in), at wholesale best rates, and we can match any quote."} />
              <Para text={"A low ceiling, a vaulted roof, or a headboard the light should be built around is where a made piece earns its place. Send a picture and the measurements, and Elor makes the piece. A made piece takes longer than buying ready, usually 3 to 6 weeks. The process, with the timeline and what drives the cost, is on [custom chandeliers](/customisation)."} />
              <Para text={"If the wiring is still open, start with the bed wall and the switch positions. [Book a lighting consultation](/consultation) and the bedroom is planned with the rest of the house. Design services are free*. The whole-house approach is in [home lighting design](/guides/home-lighting-design)."} />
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
                <details className="faq-item" name="bedroom-lighting-design">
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

      <RelatedGuides currentSlug="bedroom-lighting-design" />
    </>
  );
}
