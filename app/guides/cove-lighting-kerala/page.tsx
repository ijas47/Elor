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

const TITLE = "Cove and Profile Lighting Ideas for Homes";
const CRUMB = "Cove and Profile Lighting Ideas for Homes";
const DESC =
  "Cove and LED profile lighting ideas for Indian homes: false ceiling lips, aluminium profiles, driver access, and warm vs natural white colour choices.";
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

function SubHead({ title }: { title: string }) {
  return <h3 style={{ marginTop: 28, fontSize: 20 }}>{title}</h3>;
}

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

const faqs = [
  { q: "Should cove lighting be warm white or natural white?", a: "Use warm white (2700K-3000K) in living rooms and bedrooms for a calm evening glow. Use natural white (4000K) in kitchens, study areas, and work zones. Keep your cove light in the same colour family as your downlights so the room does not look patchy." },
  { q: "Can cove lighting replace downlights?", a: "No. Cove lighting gives a soft wash across the ceiling, which feels calm but is too dim for reading, cooking, or lighting a dining table. Pair coves with downlights or hanging fixtures on separate switches." },
  { q: "How do I stop LED dots from showing in a cove or profile?", a: "Build a lip deep enough to hide the strip from seated eye level, and place the strip inside an aluminium profile with a milky frosted diffuser. A COB LED strip also produces a smooth, continuous line of light with no visible dots." },
  { q: "Can you add cove lighting without a false ceiling?", a: "Yes. You can mount a slim wall pelmet or cornice channel near the ceiling, fix a surface aluminium profile at the wall-to-ceiling joint, or place a hidden strip on top of tall wardrobes or kitchen cabinets." },
  { q: "Where should the LED driver go so it can be replaced?", a: "Never seal an LED driver inside closed gypsum or POP. Place it behind a small service trapdoor, inside a nearby loft or cabinet top, or within reach through a removable downlight cutout." },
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
    acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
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
              Cove and profile lighting for Indian homes
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              <Bold text={"Cove lighting hides an LED strip behind a ceiling lip to wash the ceiling with a soft glow. LED profile lighting sits in an aluminium channel with a frosted diffuser, set flush in a ceiling, wall, or stair. Draw both before the gypsum or POP ceiling closes, or you will have to cut finished boards later."} />
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <ul className="check-list">
              <li><span className="tick">✓</span><Bold text={"Draw the cove lip, profile channel, and driver access point before gypsum or POP framing closes."} /></li>
              <li><span className="tick">✓</span><Bold text={"Use an aluminium channel with a frosted diffuser so you see a smooth glow instead of bright LED dots."} /></li>
              <li><span className="tick">✓</span><Bold text={"Put cove and profile lights on their own switch or dimmer, separate from your downlights."} /></li>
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
            <Row title={"Cove lighting vs LED profile lighting: quick room guide"}>
              <Para first text={"Both cove lights and LED profiles use LED strips, but they do different jobs. A cove hides the light source completely so you see an indirect glow. A profile shows as a neat, slim line of light in a ceiling, wall, or piece of furniture."} />
              <div className="spec-wrap" style={{ marginTop: 16 }}>
                <table className="spec-table">
                  <thead>
                    <tr>
                      <th scope="col">Room or zone</th>
                      <th scope="col">Best option</th>
                      <th scope="col">Recommended colour temperature</th>
                      <th scope="col">Key planning note</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Living room false ceiling tray</th>
                      <td>Perimeter or tray cove</td>
                      <td>2700K-3000K warm white</td>
                      <td>Hide the strip behind a lip so it never shows from the sofa.</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Bedroom perimeter cove</th>
                      <td>Indirect ceiling cove</td>
                      <td>2700K-3000K warm white</td>
                      <td>Check sightlines from the bed pillow before boards close.</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Hallway or feature wall graze</th>
                      <td>Recessed or plaster-in profile</td>
                      <td>3000K warm white</td>
                      <td>Keep the channel straight and set a few inches off textured walls.</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Staircase riser or handrail</th>
                      <td>Slim recessed or surface profile</td>
                      <td>3000K warm white</td>
                      <td>Aim light down onto the tread so steps stay clear without glare.</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Kitchen under-cabinet</th>
                      <td>Surface aluminium profile</td>
                      <td>4000K natural white</td>
                      <td>Mount near the front edge of the upper cabinet to light the counter.</td>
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
                  <Image
                    src={TYPES_IMAGE}
                    alt={TYPES_ALT}
                    fill
                    sizes="(max-width: 760px) 100vw, 640px"
                  />
                </div>
              </figure>
            </Row>
            <Row title={"What is cove lighting, and how should the lip be built?"}>
              <Para first text={"Cove lighting is an indirect light tucked inside a ceiling recess or step. The strip shines onto the ceiling slab or wall, and the surface bounces a soft glow back into the room. Because your eyes never look straight at the LEDs, the room feels calm and the ceiling looks taller."} />
              <Para text={"The trade-off is brightness. A cove sets the mood for an evening, but it cannot light a book, a chopping board, or a dining table on its own. Plan it as one layer alongside your main [ceiling and lighting design](/guides/ceiling-and-lighting-design)."} />
              <SubHead title={"Minimum depth and drop so the strip never shows as dots"} />
              <Para first text={"Stand or sit where people actually spend time, such as the sofa, the dining chair, or the bed, and look up at the ceiling edge. If you can see the bare LED strip or bright reflections of individual dots, the lip is too shallow or the strip sits too close to the front edge."} />
              <Para text={"Give the recess enough height and setback for the beam to spread evenly across the ceiling instead of creating a harsh bright band right beside the lip. Have your carpenter and electrician confirm the exact lip height and recess depth on site for your ceiling drop before closing the boards."} />
              <SubHead title={"Gypsum vs POP ceiling coves and why the lip is drawn before framing"} />
              <Para first text={"Both gypsum board and cast POP work for false ceiling coves. Gypsum boards give crisp, uniform straight runs and go up faster, while POP handles curved coves well if the mason finishes the lip cleanly."} />
              <Para text={"Whichever material you pick, draw three details while the framing is still open:"} />
              <Bullets items={["The lip height and recess depth that hide the strip from seated eye level.", "How the strip turns corners without dark gaps or kinks.", "Where the driver sits so an electrician can reach it years later."]} />
              <Para text={"Once gypsum or POP is taped and painted, fixing a shallow lip means cutting the ceiling open. Remember that a false ceiling cove is only a finish detail: if the room also has a heavy chandelier or ceiling fan, its anchor must go into the concrete slab, never the gypsum frame."} />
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
                    sizes="(max-width: 760px) 100vw, 640px"
                  />
                </div>
              </figure>
            </Row>
            <Row title={"Where do aluminium LED profile lights work best?"}>
              <Para first text={"An aluminium LED profile is a metal channel that holds an LED strip and clips a frosted cover over the front. The aluminium pulls heat away from the strip so it lasts longer, keeps long lines dead straight, and lets you place light where a deep cove will not fit."} />
              <SubHead title={"Recessed plaster-in profiles vs surface-mounted profiles"} />
              <Bullets items={["**Recessed plaster-in profiles** sit flush with the gypsum ceiling or wall so you see only a clean line of light with no metal rim. They look sharp in modern living rooms and hallways, but they must be fitted into the framing before putty and paint.", "**Surface-mounted profiles** screw or clip onto an existing concrete slab, shelf, staircase handrail, or cabinet underside. They are much easier to add during a renovation, though the slim metal housing stays visible when the light is off."]} />
              <Para text={"If you are planning strips inside cupboards or dressing units, follow the cabinet-specific rules in our [wardrobe lighting design](/guides/wardrobe-lighting-design) guide."} />
              <SubHead title={"Diffuser quality and why cheap strips look spotted"} />
              <Para first text={"Two things cause ugly dot patterns inside an aluminium profile: a shallow channel with a clear cover, and a low-density LED strip with wide gaps between chips. Choose a deeper profile with a milky frosted diffuser, or pair the channel with a COB LED strip, which packs the light source into a continuous ribbon."} />
              <Para text={"Match the colour temperature of your cove and profiles to the rest of the room. Mixing a cool white ceiling strip with warm white spots makes a room look patchy. Check our [colour of light](/guides/colour-of-light) guide to pick one consistent tone, and pair your indirect glow with clean [downlight placement](/guides/downlight-placement) on separate switches so you can dial the room up for tasks or down for evenings."} />
            </Row>
            <Row title={"Where does the LED driver go so it can be replaced later?"}>
              <Para first text={"LED strips rarely fail all at once, but the power supply (driver) eventually will. The most common mistake on Indian job sites is pushing the driver up into the ceiling void and sealing the gypsum shut over it. When that driver dies two years later, the only way to change it is to saw a hole in your painted ceiling."} />
              <Para text={"Plan an access point before the ceiling closes:"} />
              <Bullets items={["A neat, paintable service trapdoor tucked near a corner or passage.", "Inside a nearby loft, pelmet, or top of a tall wardrobe with airflow around the box.", "Right beside a removable downlight cutout where an electrician can pull the driver down by hand."]} />
              <Para text={"In humid and coastal parts of India, such as Kerala during the monsoon, damp air builds up inside ceiling voids and shortens the life of unsealed electronics. Use damp-rated strips in moisture-prone areas, keep driver boxes dry and ventilated, and have a licensed electrician verify the wiring and load."} />
            </Row>
            <Row title={"Can you get cove or profile lighting without a false ceiling?"}>
              <Para first text={"Yes. If you live in an apartment with a low concrete slab and do not want to drop the ceiling, you still have three practical options:"} />
              <Bullets items={["**Wall-mounted cornice or pelmet channel:** A slim ledge or purpose-made cornice runs along the wall slightly below the slab, hiding an upward-facing strip. It looks close to a built-in cove, though the top edge collects dust and needs wiping.", "**Surface slim profile at the wall-ceiling joint:** A narrow aluminium channel fixed where the wall meets the ceiling gives a tidy line of light. The trade-off is that it reads as a visible lit line rather than a hidden wash.", "**Cabinet-top strips:** Running a diffused strip along the top of tall wardrobes or kitchen units washes the ceiling above with zero civil work. Dust on top of the cabinet will show in the light, so keep it tidy."]} />
              <Para text={"All three still need a neat concealed wire feed planned before painting, and anything wired into the mains should be fitted by a licensed electrician."} />
            </Row>
            <Row title={"Ready strips or a full room lighting plan?"}>
              <Para first text={"If your false ceiling drawing is already locked in, you can pick up ready LED strips, aluminium profiles, diffusers, and drivers from [Celestial Lights](https://www.celestiallights.in). Check that the strip colour temperature and driver rating match each room before you buy."} />
              <Para text={"If you are still planning the ceiling and want coves, profiles, and spots to work together without glare or dark corners, our [lighting designer](/lighting-designer) can draw the room layout for your carpenter and electrician. Design services are free*. You can also browse fixture styles in our [lighting collections](/collections)."} />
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
                <details className="faq-item" name="cove-lighting-kerala-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a"><Bold text={f.a} /></p>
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
