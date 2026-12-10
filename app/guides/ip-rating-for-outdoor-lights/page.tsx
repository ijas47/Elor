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

const TITLE = "Outdoor Light IP Ratings: IP65 vs IP66 Chart";
const DESC =
  "IP rating chart for lights in India: what IP44, IP65, IP66 and IP67 mean, and which one each outdoor spot needs. Kerala monsoon and coast tips.";
const PATH = "/guides/ip-rating-for-outdoor-lights";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const HERO_IMAGE = "/images/guides/ip-rating-for-outdoor-lights/facade-terrace-lighting.webp";
const HERO_ALT =
  "A house facade at night with warm light lining each terrace edge";
const BODY_IMAGE = "/images/guides/ip-rating-for-outdoor-lights/outdoor-up-down-wall-light.webp";
const BODY_ALT =
  "A black outdoor wall light casting a band of light up and down a pale wall";
const CHART_IMAGE = "/images/guides/ip-rating-for-outdoor-lights/ip-rating-chart.webp";
const CHART_ALT = "IP rating chart for lights: first digit dust, second digit water";

const firstDigit = [
  ["0", "Nothing. No protection."],
  ["1", "Objects bigger than 50 mm, like the back of a hand"],
  ["2", "Objects bigger than 12.5 mm, like a finger"],
  ["3", "Objects bigger than 2.5 mm, like a tool or a thick wire"],
  ["4", "Objects bigger than 1 mm, like a thin wire or a small screw"],
  ["5", "Dust protected. A little dust can get in, but not enough to stop the fitting working."],
  ["6", "Dust tight. No dust gets in."],
];

const secondDigit = [
  ["0", "None. No protection."],
  ["1", "Drops falling straight down"],
  ["2", "Drops falling straight down, with the fitting tilted up to 15 degrees"],
  ["3", "Spray up to 60 degrees from straight down"],
  ["4", "Splashing from any direction"],
  ["5", "Low-pressure water jets from any direction"],
  ["6", "Powerful water jets from any direction"],
  ["7", "A short time under water, up to 1 metre deep for 30 minutes"],
  ["8", "Staying under water deeper than 1 metre, on terms the maker states"],
  ["9", "Hot water jets at high pressure and close range"],
];

const fittingRatings = [
  ["IP20", "Keeps out fingers. No water protection.", "Dry indoor rooms: living room, bedroom, dining"],
  ["IP44", "Keeps out bits over 1 mm. Handles splashing from any direction.", "Covered sit-out, car porch, or balcony under a slab. A bathroom near the shower."],
  ["IP54", "Dust protected. Handles splashing from any direction.", "Covered spots, where dust is a bigger worry than water"],
  ["IP65", "Dust tight. Handles low-pressure jets.", "Wall lights on an exposed facade, gate pillars, open terraces, a courtyard open to the sky"],
  ["IP66", "Dust tight. Handles powerful jets.", "Poolside and water features"],
  ["IP67", "Dust tight. Handles a short time under water.", "Poolside, water features, and uplights set into the ground"],
  ["IP68", "Dust tight. Handles staying under water.", "Fittings that sit under water all the time. Check the depth on the data sheet."],
];

const compareRatings = [
  ["IP65", "Low-pressure jets", "Rain hits the fitting, as on a facade, a gate or a terrace"],
  ["IP66", "Powerful jets", "The spot takes heavy water, as at the edge of a pool"],
  ["IP67", "A short time under water", "Water can pool around the fitting, as in the ground or a water feature"],
];

function SpecTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="spec-wrap">
      <table className="spec-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 720, height: 450, alt: HERO_ALT }],
  },
};

const steps = [
  {
    h: "Mark where rain reaches",
    p: "Walk the outside of the house in the monsoon, or ask the site engineer, and mark every point driven rain can hit.",
  },
  {
    h: "Sort each point",
    p: "Covered and only splashed: IP44. Open to driven rain, like a facade, terrace, gate, or courtyard: IP65. Jets, immersion, or ground-recessed: IP66 or IP67.",
  },
  {
    h: "Take the higher rating when unsure",
    p: "If a point sits between two categories, specify the higher one.",
  },
  {
    h: "Add finish and fixings near the coast",
    p: "On the coast, specify a corrosion-resistant body, finish, and stainless fixings as well as the IP number.",
  },
  {
    h: "Check the rating on the fitting",
    p: "Confirm the IP rating is printed on the product or its data sheet before it is installed.",
  },
];

const faqs = [
  {
    q: "What IP rating do outdoor lights need in Kerala?",
    a: "IP44 at minimum for a covered sit-out or balcony, IP65 for anything exposed to driven rain such as a facade, terrace, or open courtyard, and IP66 or IP67 for poolside and ground-recessed lights.",
  },
  {
    q: "Is IP65 waterproof?",
    a: "IP65 is protected against low-pressure water jets from any direction, which covers monsoon rain on a wall. It is not rated for immersion. Use IP67 where a fitting can sit in water.",
  },
  {
    q: "What do the two digits in IP65 mean?",
    a: "The first digit, 6, is protection against dust. The second digit, 5, is protection against water jets. The higher each digit, the more protection.",
  },
  {
    q: "What is the difference between IP65 and IP67?",
    a: "Both are dust tight. IP65 handles low-pressure water jets, like rain on a wall. IP67 handles a short time under water, up to 1 metre for 30 minutes. Use IP67 where water can pool around the fitting or where it sits in the ground.",
  },
  {
    q: "Which IP rating for a garden or gate light?",
    a: "IP65 for a gate pillar light or a garden light that stands out in the rain. IP66 or IP67 for uplights set into the ground, where water can collect around the fitting.",
  },
  {
    q: "What IP rating for indoor lights?",
    a: "IP20 is normal for dry indoor rooms like a living room or bedroom. Near a shower or a kitchen hood, use IP44 or better.",
  },
  {
    q: "Can Elor plan the outdoor lighting for my house?",
    a: "Yes. Elor designs lighting for sites anywhere in India from its centres in Kerala, and sets the IP rating, finish, and fixing for each point in the plan. Book a consultation to start.",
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
  datePublished: "2026-10-12",
  dateModified: MODIFIED,
  mainEntityOfPage: `${site.domain}${PATH}`,
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to choose the IP rating for an outdoor light",
  description: DESC,
  step: steps.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.h,
    text: s.p,
  })),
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

export default function IpRatingGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Guides", path: "/guides" },
              { name: "IP Rating for Outdoor Lights", path: PATH },
            ])
          ),
        }}
      />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Guides", path: "/guides" }, { name: "IP Rating for Outdoor Lights", path: PATH }]} />
          <Reveal as="span"><span className="eyebrow">Technical · Updated {UPDATED}</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              Read the second digit,<br /><span className="serif-i">then the place.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              <strong>IP rating chart for outdoor lights</strong>
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              An IP rating has two digits. The first is dust, 0 to 6. The
              second is water, 0 to 9. For outdoor lights, use IP44 under a
              covered sit-out or balcony, IP65 where driven rain reaches a
              facade, terrace or courtyard, and IP66 or IP67 by a pool or in
              the ground. The chart below shows every number.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              In Kerala, plan for the monsoon. Wind pushes the rain sideways,
              so a wall that looks covered can still get wet. Ready outdoor
              fittings are at{" "}
              <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights, our sister store</a>.
              {" "}Design services are free*.
            </p>
          </Reveal>
        </div>
      </section>


      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <figure>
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
          </figure>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <div className="register-row">
              <h2>What does an IP rating mean?</h2>
              <div>
                <p>
                  IP stands for ingress protection. The first digit says how
                  well the fitting keeps out solids and dust. The second says
                  how well it keeps out water. A higher second digit means
                  more water. IP20 is an indoor fitting. IP44 handles
                  splashing. IP65 handles low-pressure jets, which is what
                  monsoon rain against a wall behaves like. IP66 and IP67
                  take heavy jets or immersion.
                </p>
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
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">IP rating chart for lights</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              Each digit is a level of protection. The higher the digit, the
              more the fitting keeps out. The meanings below follow IEC 60529,
              the international standard that sets IP codes.
            </p>
          </Reveal>
          <p style={{ marginTop: 28 }}><strong>First digit: solids and dust</strong></p>
          <SpecTable head={["First digit", "What it keeps out"]} rows={firstDigit} />
          <p style={{ marginTop: 28 }}><strong>Second digit: water</strong></p>
          <SpecTable head={["Second digit", "What water it handles"]} rows={secondDigit} />
          <p style={{ marginTop: 20 }}>
            An X in place of a digit, as in IPX4, means that part was not
            tested. It does not mean zero.
          </p>
          <figure style={{ marginTop: 28, marginBottom: 0 }}>
            <div
              style={{
                position: "relative",
                aspectRatio: "3 / 2",
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              <Image
                src={CHART_IMAGE}
                alt={CHART_ALT}
                fill
                sizes="(max-width: 760px) 100vw, 760px"
              />
            </div>
          </figure>
          <p style={{ marginTop: 36 }}><strong>IP ratings you will see on light fittings</strong></p>
          <p style={{ marginTop: 12 }}>
            You will not meet most of the numbers above on a light. These are
            the ones that come up, and where each one goes on a house.
          </p>
          <SpecTable head={["Rating", "What it means", "Where it goes on a house"]} rows={fittingRatings} />
          <p style={{ marginTop: 20 }}>
            When a spot sits between two rows, take the higher rating.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">IP65 vs IP66 vs IP67: what is the difference?</h2></Reveal>
          <Reveal delay={0.06}>
            <p className="lede" style={{ marginTop: 16 }}>
              All three are dust tight. The difference is water. IP65 takes
              low-pressure jets, IP66 takes powerful jets, and IP67 can sit
              under water for a short time.
            </p>
          </Reveal>
          <SpecTable head={["Rating", "Water it handles", "Worth it on a house when"]} rows={compareRatings} />
          <p style={{ marginTop: 20 }}>
            For most wall lights out in the rain, IP65 is the number to ask
            for. Go higher only where the place calls for it.
          </p>
          <p style={{ marginTop: 16 }}>
            Two things catch people out. First, IP67 is a different test from
            IP66, so it is not simply one step better. One test sprays the
            fitting with jets. The other dips it in water. A fitting can pass
            one and fail the other, which is why some fittings carry both
            numbers, written as IP66/IP67. Second, no rating survives a poor
            install. A cable entry left open or a cover not screwed down lets
            water in, whatever the label says.
          </p>
          <h2 className="h-lg" style={{ marginTop: 56 }}>What does IP44 mean?</h2>
          <p style={{ marginTop: 16 }}>
            IP44 means the fitting keeps out solid bits bigger than 1 mm and
            handles water splashed at it from any direction. It is not rated
            for jets. That makes it a rating for covered places only: a
            sit-out, a car porch, a balcony under a slab, or a bathroom wall
            near the shower. If a storm can drive rain onto the spot, step up
            to IP65.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="register">
            <div className="register-row">
              <h2>Which IP rating for each place outside a Kerala home?</h2>
              <div>
                <p>
                  Covered sit-out, car porch, or balcony under a slab: IP44.
                  Wall lights on an exposed facade, gate pillars, open
                  terraces, and a nalukettu courtyard open to the sky: IP65.
                  Poolside, water features, and uplights set into the ground:
                  IP66 or IP67. When the place sits between two of these,
                  take the higher rating. The table and the coastal detail
                  are in the{" "}
                  <Link href="/guides/coastal-lighting-kerala">coastal lighting guide</Link>.
                  Ideas for each part of the outside, from the gate to the
                  balcony, are in the{" "}
                  <Link href="/guides/outdoor-balcony-lighting-kerala">outdoor and balcony lighting guide</Link>.
                </p>
              </div>
            </div>
            <div className="register-row">
              <h2>Is the IP rating enough near the sea?</h2>
              <div>
                <p>
                  No. The rating covers water and dust getting in. It says
                  nothing about salt air eating the body, the screws, or the
                  bracket. In Kochi, Kannur, Kozhikode, or anywhere on the
                  coast, ask for the finish and the fixings as well as the
                  number.{" "}
                  <Link href="/guides/coastal-lighting-kerala">Why brass and iron pit</Link>
                  {" "}is covered there too.
                </p>
              </div>
            </div>
            <div className="register-row">
              <h2>Do bathrooms count as outdoor?</h2>
              <div>
                <p>
                  For the fitting, nearly. A Kerala bathroom stays humid for
                  months, so a fitting near the shower wants IP44 or better.
                  The same goes for a kitchen hood zone. Where each light goes
                  in a bathroom is in the{" "}
                  <Link href="/guides/bathroom-lighting-design">bathroom lighting design guide</Link>.
                  {" "}How the whole house
                  is planned room by room is the{" "}
                  <Link href="/guides/home-lighting-design">home lighting design guide</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <h2 className="h-lg">How to choose the IP rating for an outdoor light</h2>
          <ol style={{ marginTop: 24, paddingLeft: 22 }}>
            {steps.map((step) => (
              <li key={step.h} style={{ marginTop: 14 }}>
                <strong>{step.h}.</strong> {step.p}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec glow-top">
        <div className="wrap-tight">
          <Reveal><h2 className="h-lg">Shelf, or made for the room?</h2></Reveal>
          <Reveal delay={0.06}>
            <ul className="check-list" style={{ marginTop: 28 }}>
              <li>
                <span className="tick">✓</span>
                Outdoor wall, gate, and garden fittings that already exist in
                the range are shelf pieces at Celestial Lights. Ask for the IP
                rating with the photo.
              </li>
              <li>
                <span className="tick">✓</span>
                A facade, courtyard, or pool lit as one plan, with the rating
                set per point, is a lighting design Elor draws before the
                wiring goes in.
              </li>
              <li>
                <span className="tick">✓</span>
                Custom pieces are usually ready in 3 to 6 weeks. We install
                custom lights and give installation support for everything
                else. Warranty is up to 5 years.
              </li>
              <li>
                <span className="tick">✓</span>
                The Celestial Lights store in Kannur is open: Philips Building,
                Kannur 670005, Mon-Sat 9:30 AM to 8:30 PM. The Kozhikode store
                and the Elor experience centre in Kochi are opening soon.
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
              . The first session is free. How we work on homes across India
              is on the{" "}
              <Link href="/lighting-designer">lighting designer page</Link>.
              {" "}What a custom piece costs is in the{" "}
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
                <details className="faq-item" name="ip-rating-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">
                    {f.q === "Can Elor plan the outdoor lighting for my house?" ? (
                      <>
                        Yes. Elor designs lighting for sites anywhere in India
                        from its centres in Kerala, and sets the IP rating,
                        finish, and fixing for each point in the plan.{" "}
                        <Link href="/consultation">Book a consultation</Link>
                        {" "}to start.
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

      <RelatedGuides currentSlug="ip-rating-for-outdoor-lights" />
    </>
  );
}
