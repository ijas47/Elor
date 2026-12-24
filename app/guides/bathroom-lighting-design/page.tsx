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

const TITLE = "Bathroom Lighting Design Ideas for Homes";
const CRUMB = "Bathroom Lighting Design Ideas for Homes";
const DESC =
  "Bathroom lighting design for Indian homes: mirror lights without shadows, safe IP ratings for wet zones, ceiling layers, and wiring before tiling.";
const PATH = "/guides/bathroom-lighting-design";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);

const HERO_IMAGE = "/images/guides/bathroom-lighting-design/kerala-bathroom-vanity-lighting.webp";
const HERO_ALT =
  "A bathroom with a stone vanity, a mirror lit from both sides, and a recessed downlight over the shower";
const BODY_IMAGE = "/images/guides/bathroom-lighting-design/mirror-lit-from-both-sides.webp";
const BODY_ALT =
  "A vanity mirror lit evenly from both sides by vertical wall lights, above a stone basin";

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
  { q: "What IP rating is safe for a light inside a shower?", a: "Use at least IP65 inside the shower area where direct water spray hits the fitting. Outside the direct spray zone, damp-rated IP44 or better fittings suit most bathroom ceilings and vanity areas. Always have a licensed electrician confirm the rating and wiring on site." },
  { q: "Is warm white or cool white better for a bathroom mirror?", a: "Natural white (4000K) shows truer skin tone for shaving and makeup, while warm white (3000K) feels calmer in the evening. Avoid harsh cool white (6000K+), which makes skin look washed out." },
  { q: "How high should bathroom mirror wall lights be placed?", a: "Mount side wall sconces roughly at eye level on either side of the mirror, so light hits both sides of your face evenly. Confirm the exact centre height on site based on your mirror width and user height before tiling." },
  { q: "Can you put LED profile strips in a bathroom shower niche?", a: "Yes, if you use a sealed IP65 or higher waterproof strip inside an aluminium profile and keep the LED driver completely dry and accessible outside the wet zone. Never bury a driver behind tiled walls." },
  { q: "When should bathroom lighting points be wired?", a: "Plan and chase every conduit before waterproofing and wall tiling begin. Adding a mirror sconce, niche strip, or extract fan after tiles are fixed means cutting into finished work." },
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

export default function BathroomLightingGuide() {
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
              Bathroom lighting design for Indian homes
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              <Bold text={"Good bathroom lighting puts even light at face level beside the mirror, uses the right IP rating in wet zones, and gets wired before wall tiles go up. Pair a damp-rated ceiling light with a separate mirror switch so you can see clearly for shaving or makeup without harsh overhead shadows."} />
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <ul className="check-list">
              <li><span className="tick">✓</span><Bold text={"Chase mirror, niche, and ceiling conduits before waterproofing and wall tiles go up."} /></li>
              <li><span className="tick">✓</span><Bold text={"Light your face from the sides of the mirror or a front bar, rather than relying only on a ceiling downlight."} /></li>
              <li><span className="tick">✓</span><Bold text={"Match each fitting's IP rating to its wet zone and keep every LED driver dry and reachable."} /></li>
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
            <Row title={"Bathroom lighting zones and IP ratings at a glance"}>
              <Para first text={"Water and electricity mix badly, so the first rule of bathroom lighting is matching the fixture's IP (Ingress Protection) rating to how close it sits to water spray and steam. For a full breakdown of how IP numbers work, read our [IP rating for outdoor lights](/guides/ip-rating-for-outdoor-lights) guide."} />
              <div className="spec-wrap" style={{ marginTop: 16 }}>
                <table className="spec-table">
                  <thead>
                    <tr>
                      <th scope="col">Bathroom zone</th>
                      <th scope="col">Minimum IP rating</th>
                      <th scope="col">Best fixture type</th>
                      <th scope="col">Recommended colour temperature</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Inside shower or direct spray area</th>
                      <td>IP65</td>
                      <td>Sealed waterproof recessed downlight</td>
                      <td>3000K warm white or 4000K natural white</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Above vanity or washbasin mirror</th>
                      <td>IP44</td>
                      <td>Damp-rated side sconces, backlit mirror, or front bar</td>
                      <td>4000K natural white</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Bathroom ceiling away from direct spray</th>
                      <td>IP44</td>
                      <td>Damp-rated recessed downlight or flush ceiling light</td>
                      <td>3000K warm white or 4000K natural white</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Recessed wall niche or under-vanity strip</th>
                      <td>IP65</td>
                      <td>Waterproof LED strip in sealed aluminium profile</td>
                      <td>3000K warm white</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Para text={"Always ask a licensed electrician to verify the exact fixture rating, earthing, and circuit protection for your bathroom layout before installation."} />
            </Row>
            <Row title={"How to light a bathroom mirror without shadows"}>
              <Para first text={"The mirror is where bathroom lighting either works or fails. You need even, glare-free light across both cheeks and under the chin so shaving, skincare, and makeup are easy."} />
              <SubHead title={"Side sconces at eye level vs backlit mirror vs overhead bar"} />
              <div className="spec-wrap" style={{ marginTop: 16 }}>
                <table className="spec-table">
                  <thead>
                    <tr>
                      <th scope="col">Mirror light setup</th>
                      <th scope="col">Best for</th>
                      <th scope="col">Main strength</th>
                      <th scope="col">Honest drawback</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Two side sconces at eye level</th>
                      <td>Medium and wide vanities</td>
                      <td>Most even, shadow-free light on the face</td>
                      <td>Needs wall space on both sides of the mirror and early conduit chasing</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Backlit LED mirror</th>
                      <td>Compact basins and clean modern walls</td>
                      <td>Soft halo glow with zero wall clutter</td>
                      <td>Often too dim on its own for detailed grooming without a ceiling layer</td>
                    </tr>
                    <tr>
                      <th scope="row" style={rowHeadStyle}>Overhead mirror bar</th>
                      <td>Narrow walls with no side clearance</td>
                      <td>Easy single-point wiring above the mirror</td>
                      <td>Can cast slight shadows under the brow if mounted too high</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Para text={"Put the mirror light on its own switch so you can use it without turning on the whole ceiling. For wall-sconce spacing and mounting rules across rooms, see our [wall lighting design](/guides/wall-lighting-design) guide."} />
              <SubHead title={"Why a single ceiling downlight above the basin casts harsh shadows under the eyes"} />
              <Para first text={"A single recessed downlight placed directly above your head at the washbasin is the most common mistake in Indian bathrooms. Light coming straight down hits your forehead and hair, then throws dark shadows into your eye sockets, under your nose, and under your chin."} />
              <Para text={"Keep the ceiling downlight slightly back toward the centre of the room for general brightness, and let your mirror light handle face-level grooming."} />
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
            <Row title={"Small Indian wet rooms vs dry-wet split bathrooms"}>
              <Para first text={"Many Indian flats and compact homes have an open wet room where the shower, WC, and washbasin share one tiled floor with no glass partition. Steam and splash travel across the whole room, so treat every ceiling light and mirror fitting as a damp zone and choose IP44 or better throughout."} />
              <Para text={"In a dry-wet split bathroom with a glass shower enclosure, water stays inside the wet zone. You can put an IP65 sealed downlight inside the shower on one switch, and run a softer vanity mirror setup in the dry zone on a second switch. Keep an eye on ceiling depth for the exhaust fan ducting as well so downlights do not clash with pipes above the false ceiling."} />
            </Row>
            <Row title={"What colour of light works best in a bathroom?"}>
              <Para first text={"Pick **4000K natural white** at the mirror when you want true skin tones for shaving or makeup. Pick **3000K warm white** for a recessed shower niche, under-vanity glow, or evening ceiling layer on a separate switch so late-night visits do not feel like stepping into a hospital."} />
              <Para text={"Look for a high CRI (Colour Rendering Index) bulb or integrated fitting at the mirror so skin and clothes look natural rather than dull. Keep the main ceiling light close in colour to the mirror light so the room does not look split in two. Our [colour of light](/guides/colour-of-light) guide explains Kelvin and CRI in plain terms."} />
            </Row>
            <Row title={"Wiring before tiling and handling high humidity"}>
              <Para first text={"Mark every lighting point on the bare plastered wall before waterproofing and tiling start. That includes mirror sconces, backlit mirror feeds, shower niche strips, ceiling downlights, and the exhaust fan. Once tiles are grouted, moving a wire even six inches means breaking tiles and patching waterproofing."} />
              <Para text={"If you use LED strips in a shower niche or under a floating vanity, keep the LED driver completely outside the wet zone in a dry, reachable spot such as above the dry-zone false ceiling or inside a ventilated vanity cabinet. Never bury a driver behind sealed tiles."} />
              <Para text={"In humid and coastal parts of India, including Kerala during the monsoon, bathrooms stay damp for months at a time. Cheap mild-steel trims rust fast and unsealed drivers fail early. Choose sealed damp-rated fittings with corrosion-resistant aluminium, brass, or polycarbonate trims so they hold up through every rainy season."} />
            </Row>
            <Row title={"Ready damp-rated fittings or a whole-house lighting plan?"}>
              <Para first text={"Once you know the IP rating each zone needs, you can pick up ready damp-rated bathroom lights and mirror fittings at [Celestial Lights](https://www.celestiallights.in). Check the IP mark on the box before buying for a shower or vanity spot."} />
              <Para text={"If you are building or renovating the whole house, our [lighting designer](/lighting-designer) can map your bathroom points alongside the rest of your [home lighting design](/guides/home-lighting-design) before tiling begins. Design services are free*. You can also browse fixture styles in our [lighting collections](/collections)."} />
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
                <details className="faq-item" name="bathroom-lighting-design-faq">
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
            <Link href="/guides/home-lighting-design" style={{ color: "var(--gold)" }}>Home lighting design</Link> ·             <Link href="/guides/ip-rating-for-outdoor-lights" style={{ color: "var(--gold)" }}>IP rating for outdoor lights</Link> ·             <Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>Kelvin, CRI, and beam angle</Link> ·             <Link href="/guides/how-a-lighting-plan-is-built" style={{ color: "var(--gold)" }}>How a lighting plan is built</Link> ·             <Link href="/guides/coastal-lighting-kerala" style={{ color: "var(--gold)" }}>Coastal lighting in Kerala</Link> ·             <Link href="/guides" style={{ color: "var(--gold)" }}>All lighting guides</Link>
          </p>
        </div>
      </section>

      <RelatedGuides currentSlug="bathroom-lighting-design" />
    </>
  );
}
