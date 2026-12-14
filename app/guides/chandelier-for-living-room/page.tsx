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

const TITLE = "Living Room Chandelier: Jhumar and Modern Designs";
const DESC =
  "How to pick a chandelier or jhumar for an Indian living room: size to the seating, modern or crystal, keep it off the fan and fix it to the slab.";
const PATH = "/guides/chandelier-for-living-room";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);

const HERO_IMAGE = "/images/guides/chandelier-for-living-room/living-room-crystal-chandelier.webp";
const HERO_ALT =
  "A crystal chandelier hanging over a seating group in a tall living room, with a warm wash along the curtains";
const BODY_IMAGE = "/images/guides/chandelier-for-living-room/chandelier-and-ceiling-fan.webp";
const BODY_ALT =
  "A chandelier over a seating group and a ceiling fan on a separate point in the same living room";
const STYLES_IMAGE = "/images/guides/chandelier-for-living-room/jhumar-styles-living-room.webp";
const STYLES_ALT =
  "Jhumar and chandelier styles for an Indian living room: tiered crystal, ring, linear, cluster and lantern";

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

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 1600, height: 1066, alt: HERO_ALT }],
  },
};

const faqs: { q: string; a: string; visible?: "size" | "fan" }[] = [
  {
    q: "Is a jhumar the same as a chandelier?",
    a: "Yes. In ordinary Indian use, a jhumar or a jhoomer is a chandelier, especially for a hall or living room. Size it the same way: to the seating, off the fan, and fixed to the slab.",
  },
  {
    q: "Which jhumar design is best for a living room?",
    a: "The one that suits your ceiling height and the look of the house. A tiered crystal jhumar suits a tall or double-height room. A ring or linear piece suits a low ceiling. Brass, lantern, and wooden designs suit a traditional house. Whichever you pick, size it to the seating.",
  },
  {
    q: "Is a modern chandelier good for a low ceiling?",
    a: "Yes. A ring or linear piece sits close to the ceiling, so it keeps the bottom clear of heads. As with any chandelier, keep it off the fan's sweep and fix it to the slab.",
  },
  {
    q: "What size chandelier works in a Kerala living room?",
    a: "Size it to the seating group and the ceiling height, not to the full length of the hall. The chandelier size calculator on this site turns those two measurements into a diameter and a drop.",
    visible: "size",
  },
  {
    q: "Can I have a chandelier and a ceiling fan in the same living room?",
    a: "Yes, on separate points with their own anchors, far enough apart that the blades never reach the piece. The fan guide covers the usual layouts.",
    visible: "fan",
  },
  {
    q: "Can the living-room false ceiling hold the chandelier?",
    a: "No. Gypsum and POP do not carry the weight. The anchor goes into the slab before the false ceiling closes, and the ceiling is built around it.",
  },
  {
    q: "Will a chandelier survive Kerala's humidity?",
    a: "The right one will. Choose the drops for how much cleaning you will do, and ask for a sealed finish on the metal, especially near the coast or beside an open courtyard.",
  },
  {
    q: "How should a chandelier in a double-height living room be planned?",
    a: "Size the drop to where it is seen from, including the stair and the upper landing. Fix the anchor to the top slab and plan access for cleaning and lamp changes at the same time.",
  },
  {
    q: "When is a living-room chandelier custom?",
    a: "When the ceiling, the reference picture, or the drop is not a stock size. Elor designs and makes that piece. Custom work is usually ready in 3 to 6 weeks. We install custom lights and give installation support for everything else.",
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
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function LivingRoomChandelierGuide() {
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
              { name: "Chandelier for a Living Room", path: PATH },
            ])
          ),
        }}
      />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Guides", path: "/guides" }, { name: "Chandelier for a Living Room", path: PATH }]} />
          <Reveal as="span"><span className="eyebrow">Buying guide · Updated {UPDATED}</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              A living room chandelier{" "}
              <br /><span className="serif-i">for Indian homes.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              A jhumar, or jhoomer, is a chandelier. Size it to the seating,
              not the whole hall. Keep it off the fan, and fix it to the slab
              before the false ceiling closes. Pick a style that suits the
              ceiling height and a finish that stands the humidity. Ready
              pieces are at{" "}
              <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights, our sister store</a>.
              {" "}Design services are free*.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <ul className="check-list">
            <li><span className="tick">✓</span>Size it to the seating group, not the whole hall.</li>
            <li><span className="tick">✓</span>Keep it off the fan, and fix it to the slab.</li>
            <li><span className="tick">✓</span>A jhumar, or jhoomer, is the same hanging light.</li>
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
              <h2>What people mean by a jhumar or jhoomer</h2>
              <div>
                <p>
                  In ordinary Indian use, a jhumar or a jhoomer is a
                  chandelier, especially for a hall or a living room. It is not
                  a different product, and it does not need its own catalogue.
                  Search for a jhoomer light and you will see the same hanging
                  fittings. The questions that follow are the same: how large, how it
                  sits with a fan, how it is fixed, and whether a ready piece
                  will do.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <div className="register-row">
              <h2>Jhumar designs for a living room: which style suits which room?</h2>
              <div>
                <p>
                  Match the style to the ceiling height first, then to the look
                  of the house. A tall room can carry tiers of crystal. A low
                  room is better with a ring or a line that sits close to the
                  ceiling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <div className="spec-wrap" style={{ marginTop: 0 }}>
            <table className="spec-table">
              <thead>
                <tr>
                  <th scope="col">Style</th>
                  <th scope="col">Suits</th>
                  <th scope="col">Watch out for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Crystal tiered jhumar</th>
                  <td>A formal living room, or a double-height void where the sparkle is seen from below and from the stair.</td>
                  <td>
                    Crystal sparkles most and shows dust most. The tiers need height, so it crowds a low ceiling. See{" "}
                    <Link href="/guides/crystal-vs-glass-chandelier">crystal, glass, and acrylic</Link>.
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Modern linear or ring chandelier</th>
                  <td>A low ceiling, a long seating area, or a room with clean, simple lines.</td>
                  <td>A linear piece has to line up with the sofa. Fix the furniture plan before you mark the point. More on modern pieces below.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Cluster pendant</th>
                  <td>A modern or casual room, or one corner seat, with globes or shades hung at different drops.</td>
                  <td>Every shade is one more thing to clean. Keep the lowest drop clear of anyone walking past.</td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Brass or traditional lantern</th>
                  <td>A traditional house, or a room with warm wood and old-style details.</td>
                  <td>
                    Untreated brass marks in salt air, so ask for the finish in writing. See the{" "}
                    <Link href="/guides/brass-chandelier">brass chandelier guide</Link>.
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={rowHeadStyle}>Wooden chandelier</th>
                  <td>A traditional house where a crystal piece would look out of place.</td>
                  <td>
                    Damp air is hard on any finish. Ask what the wood is sealed with. See the{" "}
                    <Link href="/guides/wooden-chandelier">wooden chandelier guide</Link>.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <figure style={{ marginTop: 24, marginBottom: 0 }}>
            <div
              style={{
                position: "relative",
                aspectRatio: "3 / 2",
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              <Image src={STYLES_IMAGE} alt={STYLES_ALT} fill sizes="(max-width: 760px) 100vw, 760px" />
            </div>
          </figure>
          <h3 className="h-md" style={{ marginTop: 36 }}>Modern chandelier for a living room: what makes it modern?</h3>
          <p className="lede" style={{ marginTop: 12 }}>
            A modern chandelier has a simpler frame: a ring, a line, or a few clean shapes in place of tiers of drops. It usually runs on LED, and many can be dimmed, but only if the fitting and its driver support it, so check before you buy. Ring and linear shapes sit close to the ceiling, which makes them a good fit for a low, single-storey living room. The trade-off is less sparkle than crystal, and in a very formal hall a plain ring can look bare. Pick warm white so it flatters skin and wood; the{" "}
            <Link href="/guides/colour-of-light">Kelvin, CRI, and beam guide</Link>{" "}
            explains the numbers on the box.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <div className="register-row">
              <h2>What size chandelier suits a Kerala living room?</h2>
              <div>
                <p>
                  Size it to the part of the room where people sit. Many
                  Kerala halls run straight into the dining area, sometimes
                  into the foyer as well, and a diameter taken from the full
                  length of that space lands too large once the sofas are in.
                  Measure the seating group, then the clear height from floor
                  to finished ceiling. The{" "}
                  <Link href="/guides/chandelier-size-calculator">chandelier size calculator</Link>
                  {" "}turns those two numbers into a diameter and a drop. Use
                  it before anyone orders a fitting from a photograph, because
                  a photograph never shows the ceiling height it was taken
                  under.
                </p>
                <p style={{ marginTop: 16 }}>
                  Looking for a chandelier for a hall? In most Kerala homes the
                  hall is the living room, so the same rule applies: size it to
                  the seating, and run your numbers through the{" "}
                  <Link href="/guides/chandelier-size-calculator">size calculator</Link>.
                </p>
                <p style={{ marginTop: 16 }}>
                  The bottom of the piece has to clear anyone walking past,
                  and it should not sit in the line of sight between two
                  people talking across the sofas. If the dining table shares
                  the room, the dining area usually gets its own light. One
                  large piece trying to cover both ends up in the wrong place
                  for each.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>Can a chandelier and a ceiling fan share a living room?</h2>
              <div>
                <p>
                  Yes, but not the same point. In most Kerala homes the fan
                  runs for much of the year, so the living room has to work
                  with it rather than around it. The fan and the chandelier
                  each get their own position and their own anchor, far
                  enough apart that the blades never reach the piece and the
                  fan does not set the drops swinging. A fan moving air past
                  crystal also carries dust onto it, which matters later when
                  the piece needs cleaning.
                </p>
                <p style={{ marginTop: 16 }}>
                  Where the ceiling is only one storey high, a low,
                  close-fitting piece over the seating with the fan elsewhere
                  is often the cleaner answer. The usual layouts and
                  clearances are in{" "}
                  <Link href="/guides/chandelier-with-ceiling-fan">chandelier with a ceiling fan</Link>.
                </p>

                <figure style={{ marginTop: 24, marginBottom: 0 }}>
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "16 / 10",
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
              <h2>What changes in a double-height living room?</h2>
              <div>
                <p>
                  A double-height void, common in Kerala villas and in homes
                  built by families working abroad, gives the chandelier more
                  room and makes every decision harder to undo. The piece is
                  seen from the floor, from the stair, and from the upper
                  landing, so it has to read from above as well as below. The
                  drop is set by where it is seen from, not by a stock length.
                </p>
                <p style={{ marginTop: 16 }}>
                  The anchor goes into the slab at the top of the void, and
                  the wiring and access are planned at the same time. Someone
                  will need to reach that piece to clean it and to change a
                  lamp. If the stair wraps the void, the{" "}
                  <Link href="/guides/staircase-lighting-design">staircase lighting guide</Link>
                  {" "}covers the clearances from the flight and the handrail.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>Can a false ceiling hold a living room chandelier?</h2>
              <div>
                <p>
                  The decorative ceiling does not carry the weight. Gypsum
                  and POP are finishes, not structure. The fixing goes into
                  the RCC slab, on a point marked while the false ceiling is
                  still open, and the ceiling is then built around it. Leave
                  that until the gypsum has closed and the choices are to cut
                  the ceiling or to hang something lighter than you wanted.
                  What each ceiling build-up can and cannot hold is in the{" "}
                  <Link href="/guides/false-ceiling-chandelier-weight">false-ceiling guide</Link>.
                </p>
                <p style={{ marginTop: 16 }}>
                  The same moment is when the circuits are decided. Cove
                  light, spots, and the chandelier are three jobs and work
                  better on three switches, so the room can be bright for
                  guests and soft in the evening. How that is laid out is in{" "}
                  <Link href="/guides/ceiling-and-lighting-design">ceiling and lighting design</Link>.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>Which chandelier material lasts in Kerala&apos;s humidity?</h2>
              <div>
                <p>
                  Crystal, glass, and acrylic all behave differently in
                  weight, in the light they give, and in how much cleaning
                  they ask for. Crystal sparkles most and shows dust most.
                  Glass glows rather than sparkles and is more forgiving. The
                  comparison is in{" "}
                  <Link href="/guides/crystal-vs-glass-chandelier">crystal, glass, and acrylic</Link>.
                </p>
                <p style={{ marginTop: 16 }}>
                  The metal matters as much as the drops. A living room near
                  the coast in Kochi, Kannur, or Kozhikode, or one opening
                  onto a nalukettu courtyard, sees damp air for months.
                  Untreated brass and iron mark in salt air, so ask for the
                  finish in writing. The{" "}
                  <Link href="/guides/brass-chandelier">brass guide</Link>
                  {" "}and the{" "}
                  <Link href="/guides/coastal-lighting-kerala">coastal guide</Link>
                  {" "}explain what to ask for. For a traditional house where
                  a crystal piece would look out of place, the{" "}
                  <Link href="/guides/wooden-chandelier">wooden chandelier guide</Link>
                  {" "}is the other route.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>How should a living room chandelier be switched?</h2>
              <div>
                <p>
                  On its own switch, and ideally on a dimmer if the fitting
                  and the lamps support one. A chandelier is the object
                  people notice, but it is rarely the light anyone wants for
                  a quiet evening with the fan on and the television running.
                  Lamps beside the sofa and a soft cove carry most evenings.
                  How the cove, spots and switches fit the whole room is in{" "}
                  <Link href="/guides/living-room-lighting-design">living room lighting design</Link>.
                  The chandelier comes on when guests arrive, for a function,
                  or for an occasion such as Onam or a wedding visit. Choose
                  a warm colour of light so it flatters skin and wood; the{" "}
                  <Link href="/guides/colour-of-light">Kelvin, CRI, and beam guide</Link>
                  {" "}explains the numbers on the box.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>How do I keep a living room chandelier clean?</h2>
              <div>
                <p>
                  Plan for it before you buy. A piece over the seating at
                  normal height can be wiped in place from a stable platform.
                  A piece in a double-height void needs proper access, so
                  decide at the start who will clean it and how. The routine,
                  with the power off at the breaker, is in{" "}
                  <Link href="/guides/how-to-clean-a-crystal-chandelier">how to clean a crystal chandelier</Link>.
                </p>
              </div>
            </div>

            <div className="register-row">
              <h2>Should I buy a ready chandelier or have one made?</h2>
              <div>
                <p>
                  If a piece in the collection already fits the seating, the
                  ceiling height, and the finish you want, it is a shelf
                  fitting from Celestial Lights. You can see it at the
                  Celestial Lights store in Kannur (Philips Building, Kannur
                  670005), open Monday to Saturday, 9:30 AM to 8:30 PM.
                  The Kozhikode store and the Elor experience centre in Kochi are opening soon.
                  When the void is unusual, the ceiling has an off-centre
                  beam, or the picture you have saved is not something anyone
                  stocks, Elor designs and makes the piece. How that works, with
                  timelines and what drives the cost, is on{" "}
                  <Link href="/customisation">custom chandeliers</Link>
                  , and the{" "}
                  <Link href="/guides/chandelier-pricing-guide">pricing guide</Link>
                  {" "}covers budgeting.
                </p>
                <p style={{ marginTop: 16 }}>
                  If the ceiling is still open and the room is still being
                  drawn, start with the plan rather than the piece.{" "}
                  <Link href="/consultation">Book a lighting consultation</Link>
                  {" "}and the living room is planned with the rest of the
                  house before anything is bought. The method is in{" "}
                  <Link href="/guides/how-a-lighting-plan-is-built">how a lighting plan is built</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">Shelf, or made for the room?</h2></Reveal>
          <Reveal delay={0.06}>
            <ul className="check-list" style={{ marginTop: 28 }}>
              <li>
                <span className="tick">✓</span>
                A living-room piece that already exists in the collection is
                a shelf fitting at Celestial Lights.
              </li>
              <li>
                <span className="tick">✓</span>
                A double-height void, an off-centre beam, or a picture nobody
                stocks is a piece Elor designs and makes.
              </li>
              <li>
                <span className="tick">✓</span>
                Custom pieces are usually ready in 3 to 6 weeks. We install
                custom lights and give installation support for everything
                else. Warranty is up to 5 years.
              </li>
              <li>
                <span className="tick">✓</span>
                Kannur is a Celestial Lights store. The Kozhikode store and the Elor
                experience centre in Kochi are opening soon.
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="cta-ctas" style={{ marginTop: 30 }}>
              <MagneticButton href="/customisation" variant="gold">
                Send a picture <span className="arr">→</span>
              </MagneticButton>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="form-note" style={{ marginTop: 18 }}>
              Want the plan before the piece?{" "}
              <Link href="/consultation">Book a consultation</Link>
              . What a custom piece costs is in the{" "}
              <Link href="/guides/chandelier-pricing-guide">pricing guide</Link>.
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
                <details className="faq-item" name="living-room-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">
                    {f.visible === "size" ? (
                      <>
                        Size it to the seating group and the ceiling height,
                        not to the full length of the hall. The{" "}
                        <Link href="/guides/chandelier-size-calculator">chandelier size calculator</Link>
                        {" "}on this site turns those two measurements into a
                        diameter and a drop.
                      </>
                    ) : f.visible === "fan" ? (
                      <>
                        Yes, on separate points with their own anchors, far
                        enough apart that the blades never reach the piece.
                        The{" "}
                        <Link href="/guides/chandelier-with-ceiling-fan">fan guide</Link>
                        {" "}covers the usual layouts.
                      </>
                    ) : (
                      f.a
                    )}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides currentSlug="chandelier-for-living-room" />
    </>
  );
}
