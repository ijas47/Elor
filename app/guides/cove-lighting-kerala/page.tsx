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

const TITLE = "Cove Lighting for Indian Homes (Kerala Tips)";
const CRUMB = "Cove Lighting for Indian Homes (Kerala Tips)";
const DESC =
  "What is cove lighting, which type suits your room, how to get it without a false ceiling, and what you can DIY. Plan the lip before the ceiling closes.";
const PATH = "/guides/cove-lighting-kerala";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);

const HERO_IMAGE = "/images/guides/cove-lighting-kerala/kerala-living-room-cove-lighting.webp";
const HERO_ALT =
  "A living room with laterite walls, teak seating, and warm cove light washing a tray ceiling";
const BODY_IMAGE = "/images/guides/cove-lighting-kerala/hidden-led-cove-strip.webp";
const BODY_ALT =
  "A hidden LED strip set in the lip of a gypsum cove, washing the ceiling with warm light";

const TYPES_IMAGE = "/images/guides/cove-lighting-kerala/cove-types-diagram.webp";
const TYPES_ALT =
  "Types of cove lighting: ceiling edge, tray, wall cove and a ledge without a false ceiling";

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
  { q: "Can a cove replace downlights?", a: "No. A cove gives a soft wash on the ceiling. It is not enough on its own for tasks, for a dining table, or for a dark corner. You still need spots or a hanging piece where the work happens, each on its own switch." },
  { q: "When does the carpenter need the drawing?", a: "Before the gypsum or POP closes. The drawing should show the lip height, the depth of the recess, the corners, and where the driver sits, while the ceiling is still open." },
  { q: "Can I add a cove after the ceiling is finished?", a: "Sometimes, but it usually means opening the ceiling at the edge and making that good again. It is cleaner to draw the cove before the ceiling closes." },
  { q: "What is the difference between cove and profile lighting?", a: "A cove is the recess or ledge that hides the light. A profile is the aluminium channel that holds the strip, often with a diffuser. A profile can also be fixed on a surface with no cove at all." },
  { q: "Can I add cove lighting to a room with no false ceiling?", a: "Yes. Use a wall-mounted ledge or pelmet, a surface profile where the wall meets the ceiling, or a strip on top of tall cabinets. Each still needs a lip or a diffuser to hide the strip, and a neat feed." },
];

const faqBodies = [
  <>No. A cove gives a soft wash on the ceiling. It is not enough on its own for tasks, for a dining table, or for a dark corner. You still need spots or a hanging piece where the work happens, each on its own switch.</>,
  <>Before the gypsum or POP closes. The drawing should show the lip height, the depth of the recess, the corners, and where the driver sits, while the ceiling is still open.</>,
  <>Sometimes, but it usually means opening the ceiling at the edge and making that good again. It is cleaner to draw the cove before the ceiling closes.</>,
  <>A cove is the recess or ledge that hides the light. A profile is the aluminium channel that holds the strip, often with a diffuser. A profile can also be fixed on a surface with no cove at all.</>,
  <>Yes. Use a wall-mounted ledge or pelmet, a surface profile where the wall meets the ceiling, or a strip on top of tall cabinets. Each still needs a lip or a diffuser to hide the strip, and a neat feed.</>,
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Cove and profile lighting for Indian homes (Kerala tips)",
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

export default function CoveLightingGuide() {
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
            <span className="eyebrow">Guide · Updated {UPDATED}</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              Cove and profile lighting for Indian homes (Kerala tips)
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              Cove lighting is a hidden strip that washes the ceiling or a wall with a soft glow. You can get it without a false ceiling, using a ledge, a pelmet or a surface profile. A small plug-in strip is a fair DIY job. Anything wired into the mains is the electrician's job.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              Draw the recess, the lip, and the driver while the gypsum or POP is still open. If you can see the strip from the sofa, the lip is too shallow or the profile has no diffuser. Elor plans the ceiling. Design services are free*.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <ul className="check-list">
              <li><span className="tick">✓</span>Draw the cove before the gypsum or POP closes.</li>
              <li><span className="tick">✓</span>Hide the strip behind a lip or a profile, so you cannot see it from the sofa.</li>
              <li><span className="tick">✓</span>Put the cove on its own dimmer.</li>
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
              <h2>What is cove lighting?</h2>
              <div>
                <p>Cove lighting is light hidden in a ledge or a recess and aimed at the ceiling or a wall. You see a glow on the surface, not the strip that makes it. The light bounces back soft, so it rarely glares. It is a mood and background light. It makes a ceiling look higher and a room feel calmer in the evening, but it is not the light you read or cook by.</p>
                <h3 style={{ marginTop: 24 }}>What a cove is, and what a profile is</h3>
                <p style={{ marginTop: 16 }}>A cove is a recess in the false ceiling, usually at the edge or in a tray, that hides a strip of light and washes the ceiling above it. The light is meant to be seen as a glow, not as a row of dots.</p>
                <p style={{ marginTop: 16 }}>A profile is the aluminium channel that holds the strip, often with a diffuser in front of it. The diffuser spreads the light so the individual lamps do not show. A cove and a profile often work together: the recess hides the hardware, and the profile keeps the strip straight and even.</p>
                <p style={{ marginTop: 16 }}>This is not the same job as a downlight or a chandelier. Those light the room or the table. A cove lights the ceiling.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>What are the types of cove lighting?</h2>
              <div>
                <p>The types of cove lighting differ by where the strip hides and which surface it lights. Five are common in Indian homes:</p>
                <ul className="check-list" style={{ marginTop: 16 }}>
                  <li><span className="tick">✓</span><span><strong>Ceiling-edge (perimeter) cove.</strong> A recess runs along the edge of the false ceiling and lights the ceiling band above it.</span></li>
                  <li><span className="tick">✓</span><span><strong>Tray or raised-ceiling cove.</strong> The centre of the ceiling steps up, and the strip hides in the step. The raised panel glows, which makes the room feel taller.</span></li>
                  <li><span className="tick">✓</span><span><strong>Wall cove or wall wash.</strong> The strip is aimed down or up a wall instead of at the ceiling. It suits a textured or laterite wall.</span></li>
                  <li><span className="tick">✓</span><span><strong>Floating ceiling or pelmet cove.</strong> A panel or a pelmet stands a little away from the wall or ceiling, and light spills out around its edge.</span></li>
                  <li><span className="tick">✓</span><span><strong>Cove inside furniture.</strong> A strip on top of a wardrobe, behind a headboard, or behind a TV unit. It is the easiest cove to add late, since it needs no ceiling work.</span></li>
                </ul>
                <figure style={{ marginTop: 24, marginBottom: 0 }}>
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "3 / 2",
                      borderRadius: 18,
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={TYPES_IMAGE}
                      alt={TYPES_ALT}
                      fill
                      sizes="(max-width: 760px) 100vw, 640px"
                    />
                  </div>
                </figure>
                <p style={{ marginTop: 16 }}>The strip itself comes in two common forms. One is a strip set in an aluminium profile with a diffuser in front. The other is a COB-style strip, which gives a continuous line of light with no visible dots.</p>
                <p style={{ marginTop: 16 }}>A cove is only one part of a ceiling. For downlights, spots and the decorative piece, see <Link href="/guides/ceiling-and-lighting-design" style={{ color: "var(--gold)" }}>ceiling and lighting design</Link>. For how a cove fits each room, see <Link href="/guides/living-room-lighting-design" style={{ color: "var(--gold)" }}>living room lighting design</Link> and <Link href="/guides/bedroom-lighting-design" style={{ color: "var(--gold)" }}>bedroom lighting design</Link>.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Draw it before the gypsum or POP closes</h2>
              <div>
                <p>The carpenter and the electrician need a drawing while the ceiling is still open. That drawing should show:</p>
                <ul className="check-list" style={{ marginTop: 16 }}>
                  <li><span className="tick">✓</span>the lip that hides the strip, and how deep the recess is</li>
                  <li><span className="tick">✓</span>how the corners turn, so the strip does not break or glare at a join</li>
                  <li><span className="tick">✓</span>where the driver sits, and how someone can reach it later</li>
                </ul>
                <p style={{ marginTop: 16 }}>Once the gypsum or POP is closed, changing the lip or the depth means cutting the ceiling. If the house also needs a chandelier, the slab anchor is a separate job and has to be marked at the same time. That is in the <Link href="/guides/false-ceiling-chandelier-weight" style={{ color: "var(--gold)" }}>false-ceiling guide</Link>. The cove is one part of a whole-ceiling plan; <Link href="/guides/ceiling-and-lighting-design" style={{ color: "var(--gold)" }}>ceiling and lighting design</Link> shows how the pieces sit together, and <Link href="/guides/how-a-lighting-plan-is-built" style={{ color: "var(--gold)" }}>how a lighting plan is built</Link> covers the order of work.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>How to hide the strip</h2>
              <div>
                <p>Stand where people sit, usually the sofa, and look up. If you can see the dots, the lip is too shallow or the profile has no diffuser. The fix is in the drawing, not in a brighter strip.</p>
                <p style={{ marginTop: 16 }}>A shallow lip is a common miss in a hurry. So is a strip left bare in a recess that can be seen from the dining chair. Get the depth right before the boards go up.</p>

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
              <h2>Where a cove helps, and where it is not enough</h2>
              <div>
                <p>A cove is good for a calm wash in a living room, a bedroom, or a passage. It is not the only light the room needs. You still want spots or a hanging piece for the table, the art, or a dark corner, and those should be on their own switches. A cove on a dimmer can carry a quiet evening; the brighter lights come on when the room has to work harder.</p>
                <p style={{ marginTop: 16 }}>Spots that glare are a different problem, covered in <Link href="/guides/why-downlights-glare" style={{ color: "var(--gold)" }}>why downlights glare</Link>. How to place those spots is in <Link href="/guides/downlight-placement" style={{ color: "var(--gold)" }}>how to place downlights</Link>.</p>
                <p style={{ marginTop: 16 }}>Do not mix colour temperatures in one room without a reason. If the cove is a different colour from the spots or the chandelier, the ceiling will look one way and the table another. The numbers on the box are explained in <Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>colour of light</Link>.</p>
                <p style={{ marginTop: 16 }}>A rope light or a fluorescent tube is not the current default for a new cove. Use a proper strip in a profile, planned with the ceiling.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Can you have cove lighting without a false ceiling?</h2>
              <div>
                <p>Yes. Cove lighting without a false ceiling is common in flats. You build a small hiding place for the strip instead of a recess, in one of three ways:</p>
                <ul className="check-list" style={{ marginTop: 16 }}>
                  <li><span className="tick">✓</span><span><strong>A wall-mounted ledge or pelmet near the ceiling.</strong> A narrow shelf or box runs along the wall a little below the ceiling. The strip sits on top and washes the ceiling. It looks close to a real cove, but the ledge shows and collects dust.</span></li>
                  <li><span className="tick">✓</span><span><strong>A surface profile at the wall and ceiling joint.</strong> A slim profile with a diffuser is fixed where the wall meets the ceiling. It gives a clean line of light. The drawback is that you see the profile, so it reads as a lit line, not a hidden glow.</span></li>
                  <li><span className="tick">✓</span><span><strong>Light on top of tall cabinets.</strong> A strip on top of a wardrobe or a kitchen cabinet that stops short of the ceiling. It only works where the cabinets run, and dust on top shows in the light.</span></li>
                </ul>
                <p style={{ marginTop: 16 }}>Two rules still apply. The ledge or cabinet needs a lip, or a profile with a diffuser, so the strip is hidden from the sofa or the bed. And the feed still has to reach it neatly. Plan where the socket or point goes before the wall is painted.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Can you do cove lighting yourself?</h2>
              <div>
                <p>DIY cove lighting is fine for a small, ready-made setup.</p>
                <p style={{ marginTop: 16 }}><strong>A fair DIY job:</strong></p>
                <ul className="check-list" style={{ marginTop: 8 }}>
                  <li><span className="tick">✓</span>a ready plug-in or low-voltage strip, set into a profile, on an existing ledge, pelmet or cabinet top</li>
                </ul>
                <p style={{ marginTop: 16 }}><strong>The electrician's job:</strong></p>
                <ul className="check-list" style={{ marginTop: 8 }}>
                  <li><span className="tick">✓</span>anything wired into the mains</li>
                  <li><span className="tick">✓</span>a driver fitted inside the ceiling</li>
                  <li><span className="tick">✓</span>a new recess or ledge cut into a finished ceiling</li>
                </ul>
                <p style={{ marginTop: 16 }}>This guide does not give wiring steps. If the strip needs a new point, a switch or a driver in the ceiling, call a licensed electrician.</p>
                <p style={{ marginTop: 16 }}>Most DIY coves that look wrong have one of these problems:</p>
                <ul className="check-list" style={{ marginTop: 16 }}>
                  <li><span className="tick">✓</span><span><strong>The strip shows from the seat.</strong> The lip is too low, or there is no lip at all.</span></li>
                  <li><span className="tick">✓</span><span><strong>Dots show on the wall or ceiling.</strong> There is no diffuser, or the strip is too close to the surface it lights.</span></li>
                  <li><span className="tick">✓</span><span><strong>The driver has no access.</strong> It is pushed into a ledge or a cabinet top where no one can reach it later.</span></li>
                  <li><span className="tick">✓</span><span><strong>Mixed colours of light.</strong> A cool white strip next to warm white spots makes the room look patchy. See <Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>colour of light</Link>.</span></li>
                </ul>
              </div>
            </div>
            <div className="register-row">
              <h2>POP, gypsum, and damp rooms</h2>
              <div>
                <p>A cove is a finish detail in the ceiling, not a structure. It does not change the rule that a chandelier is fixed to the slab, not to the gypsum or the POP.</p>
                <p style={{ marginTop: 16 }}>In a damp room, or in a house close to the sea, be careful with the fittings and the drivers. This matters in many Kerala homes, where the coast and the monsoon bring damp into ceilings. The cautious notes are in <Link href="/guides/coastal-lighting-kerala" style={{ color: "var(--gold)" }}>coastal lighting in Kerala</Link> and <Link href="/guides/ip-rating-for-outdoor-lights" style={{ color: "var(--gold)" }}>IP ratings for outdoor lights</Link>. Ask the electrician to choose a fitting that suits the room.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Ready profiles, or a plan for the whole ceiling</h2>
              <div>
                <p>Look for ready profiles, diffusers, and strips at <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights, our sister store</a>. Elor plans the ceiling, including the recess, the lip, and how the cove sits with the rest of the lights.</p>
                <p style={{ marginTop: 16 }}>If you are planning more than one room, start with <Link href="/guides/home-lighting-design" style={{ color: "var(--gold)" }}>home lighting design</Link>, which covers the whole house.</p>
                <p style={{ marginTop: 16 }}>If the ceiling is still open, <Link href="/consultation" style={{ color: "var(--gold)" }}>book a lighting consultation</Link> and draw the cove with the rest of the house.</p>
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
                <details className="faq-item" name="cove-lighting-kerala-faq">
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
            <MagneticButton href={CELESTIAL} variant="ghost" external>See the range <span className="arr">→</span></MagneticButton>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <h2 className="h-lg">More guides</h2>
          <p className="lede" style={{ marginTop: 16 }}>
            <Link href="/guides/ceiling-and-lighting-design" style={{ color: "var(--gold)" }}>Ceiling and lighting design</Link> ·             <Link href="/guides/downlight-placement" style={{ color: "var(--gold)" }}>How to place downlights</Link> ·             <Link href="/guides/false-ceiling-chandelier-weight" style={{ color: "var(--gold)" }}>False-ceiling chandelier weight</Link> ·             <Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>Colour of light</Link> ·             <Link href="/guides/living-room-lighting-design" style={{ color: "var(--gold)" }}>Living room lighting design</Link> ·             <Link href="/guides/bedroom-lighting-design" style={{ color: "var(--gold)" }}>Bedroom lighting design</Link> ·             <Link href="/guides" style={{ color: "var(--gold)" }}>All lighting guides</Link>
          </p>
        </div>
      </section>

      <RelatedGuides currentSlug="cove-lighting-kerala" />
    </>
  );
}
