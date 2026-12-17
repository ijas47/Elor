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

const TITLE = "Outdoor and Balcony Lighting Ideas for Homes";
const CRUMB = "Outdoor and Balcony Lighting";
const DESC =
  "Outdoor and balcony lighting ideas for Indian homes: light the seat, door and steps first, then the gate and facade, with fittings rated for monsoon rain.";
const H1 = "Outdoor and balcony lighting ideas for Indian homes";
const PATH = "/guides/outdoor-balcony-lighting-kerala";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);

const HERO_IMAGE = "/images/guides/outdoor-balcony-lighting-kerala/kerala-villa-facade-lighting.webp";
const HERO_ALT =
  "A tropical modern villa at night, with warm facade uplights, path lights along the driveway, and a lit balcony";
const BODY_IMAGE = "/images/guides/outdoor-balcony-lighting-kerala/facade-up-down-wall-light.webp";
const BODY_ALT =
  "A black up-down wall light on a white facade, throwing a beam up and down the wall";

const GATE_IMAGE = "/images/guides/outdoor-balcony-lighting-kerala/gate-elevation-lighting-diagram.webp";
const GATE_ALT =
  "Gate and elevation lighting for an Indian house: pillar lights, house number light and a soft graze on the front";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 1400, height: 1050, alt: HERO_ALT }],
  },
};

const faqs = [
  { q: "What lights are best for a balcony?", a: "A fitting rated for the spot, in warm white, aimed at the floor and the seat. A covered sit-out and an open balcony need different ratings, and the IP guide gives the number for each. Skip floodlights. They light the road and the neighbour more than your chair." },
  { q: "Can I use an indoor wall light on a balcony?", a: "Not on an open balcony. An indoor fitting is not made for rain, and a Kerala monsoon will reach it. Under a deep covered sit-out it may sit out of the rain, but a fitting meant for outdoor use is the safer choice. Check the rating in the IP guide." },
  { q: "How do I light a balcony without wiring?", a: "This guide does not cover plug-in or solar lights. A wired point is the better plan. If the walls are still open, mark a point for the balcony on the drawing before the plaster. Adding one later means cutting plaster or lifting tiles." },
  { q: "When should outdoor points be decided?", a: "Before the plaster and the paving. The facade, steps, gate, and sit-out need wires laid while the walls and floor are open. Adding a point later means cutting plaster or lifting tiles." },
  { q: "Do fairy lights count as the outdoor plan?", a: "No. Fairy lights and rope lights are fine for a festival or a wedding. They do not light the seat, the door, or the steps, so they should not be the main outdoor lighting. Plan the useful light first." },
  { q: "Should gate lights be on a timer?", a: "Only if you want them to be. You can use a switch inside the house, a timer, or a dusk sensor. A switch gives you full control. A timer or a sensor saves you from walking to the switch each evening. The choice is yours." },
];

const faqBodies = [
  <>A fitting rated for the spot, in warm white, aimed at the floor and the seat. A covered sit-out and an open balcony need different ratings, and the IP guide gives the number for each. Skip floodlights. They light the road and the neighbour more than your chair.</>,
  <>Not on an open balcony. An indoor fitting is not made for rain, and a Kerala monsoon will reach it. Under a deep covered sit-out it may sit out of the rain, but a fitting meant for outdoor use is the safer choice. Check the rating in the IP guide.</>,
  <>This guide does not cover plug-in or solar lights. A wired point is the better plan. If the walls are still open, mark a point for the balcony on the drawing before the plaster. Adding one later means cutting plaster or lifting tiles.</>,
  <>Before the plaster and the paving. The facade, steps, gate, and sit-out need wires laid while the walls and floor are open. Adding a point later means cutting plaster or lifting tiles.</>,
  <>No. Fairy lights and rope lights are fine for a festival or a wedding. They do not light the seat, the door, or the steps, so they should not be the main outdoor lighting. Plan the useful light first.</>,
  <>Only if you want them to be. You can use a switch inside the house, a timer, or a dusk sensor. A switch gives you full control. A timer or a sensor saves you from walking to the switch each evening. The choice is yours.</>,
];

const articleSchema = {
  "@type": "Article",
  "@id": `${site.domain}${PATH}#article`,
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
  inLanguage: "en-IN",
  about: "Outdoor, balcony, gate and facade lighting for Indian homes",
};

const faqSchema = {
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const { "@context": _bcContext, ...breadcrumbRest } = breadcrumbSchema([
  { name: "Guides", path: "/guides" },
  { name: CRUMB, path: PATH },
]);
const breadcrumbNode = { ...breadcrumbRest, "@id": `${site.domain}${PATH}#breadcrumb` };

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [articleSchema, breadcrumbNode, faqSchema],
};

export default function OutdoorBalconyLightingGuide() {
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
              The best balcony lighting ideas start with the chair, the door, and the steps, not a string of decorative dots. A covered sit-out and an open balcony are different jobs, so use a fitting made for the rain that reaches each spot, and a finish that can take salt air near the sea. Decorative lights come last.
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              Buy ready fittings at Celestial. Elor plans the house. Design services are free*.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <ul className="check-list">
              <li><span className="tick">✓</span>Light the seat, the door, and the steps first. Decorative dots come last, if at all.</li>
              <li><span className="tick">✓</span>A covered sit-out and an open balcony need different fittings, because rain reaches them differently.</li>
              <li><span className="tick">✓</span>The weather rating and the metal for the coast have their own guides. This page links them instead of repeating them.</li>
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
              <h2>What should you light first? The seat, the door, and the steps</h2>
              <div>
                <p>Start from how the family uses the space after dark. In most Kerala houses the sit-out is used most evenings. People read the paper there, take tea, wait for a child, or talk to a neighbour at the gate. Light that seat first, so a face and a cup can be seen without glare.</p>
                <p style={{ marginTop: 16 }}>Next, light the way in and out. The front door needs enough light to find the keys and to see who is standing there. Every step, and any change in level, needs light so nobody trips on a wet night. Low light near the edge of a step or a path does this better than one bright lamp that shines into the eyes of the person walking up.</p>
                <p style={{ marginTop: 16 }}>Only then look at the rest. A string of decorative dots on the parapet is not a plan. It looks festive for a week and leaves the steps dark.</p>
                <p style={{ marginTop: 16 }}>A simple way to list it, place by place:</p>
                <ul className="check-list" style={{ marginTop: 16 }}>
                  <li><span className="tick">✓</span><strong>Covered sit-out:</strong> a wall light or a ceiling light over the seat, and a light at the door. On a switch by the door.</li>
                  <li><span className="tick">✓</span><strong>Open balcony:</strong> a wall light that suits open rain, placed where it lights the floor and the chair, not the neighbour.</li>
                  <li><span className="tick">✓</span><strong>Facade:</strong> a soft graze up or down the wall, on its own circuit, with a timer or sensor if you want it to come on at dusk.</li>
                  <li><span className="tick">✓</span><strong>Steps and path:</strong> low light at each step or along the edge, aimed down.</li>
                  <li><span className="tick">✓</span><strong>Gate and pillars:</strong> a light on each gate pillar, aimed at the gate and the ground, not out at the road.</li>
                  <li><span className="tick">✓</span><strong>House number:</strong> a small light on the number, so the house can be found after dark.</li>
                  <li><span className="tick">✓</span><strong>A little garden:</strong> a few points on a tree or a planter, aimed down or across, not into windows.</li>
                </ul>
              </div>
            </div>
            <div className="register-row">
              <h2>Balcony lighting ideas that work in rain and at night</h2>
              <div>
                <p>Good balcony lighting ideas light the chair, the door, and the floor, with a fitting that suits the rain at that spot. Keep one warm white, aim every light at your own space, and save decorative strings for festivals.</p>
                <ol style={{ marginTop: 16, paddingLeft: 20, listStyle: "decimal" }}>
                  <li style={{ marginTop: 8 }}><strong>A wall light over the chair.</strong> It puts light on a face and a cup without glare. Where it suits: a covered sit-out, an open balcony, or a small flat balcony. On an open balcony, pick one made for open rain.</li>
                  <li style={{ marginTop: 8 }}><strong>A ceiling light under the slab.</strong> One light over the seat, so the sitting area is lit from above. Where it suits: a covered sit-out, where there is a slab over the seat.</li>
                  <li style={{ marginTop: 8 }}><strong>Low light at each step.</strong> A low light near the edge of each step, aimed down, so nobody trips on a wet night. Where it suits: steps up to the sit-out or the front door, and any balcony with a change in level.</li>
                  <li style={{ marginTop: 8 }}><strong>A light at the door, on a switch by the door.</strong> Enough light to find the keys and see who is there. Where it suits: a covered sit-out, and any balcony door you use after dark.</li>
                  <li style={{ marginTop: 8 }}><strong>A planter or a small tree, lit across.</strong> A few points aimed down or across the leaves, never into windows. Where it suits: a sit-out or an open balcony with plants, or one big planter on a small flat balcony.</li>
                  <li style={{ marginTop: 8 }}><strong>One warm white everywhere.</strong> Use the same warm white on the balcony and the sit-out, so the front looks like one house. The numbers are in our <Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>colour of light guide</Link>. Where it suits: every spot.</li>
                  <li style={{ marginTop: 8 }}><strong>A soft graze on one feature wall.</strong> An up-down light on one wall with texture, such as laterite, stone, or timber. Where it suits: a covered sit-out wall or the facade. Skip it on a short, plain balcony wall, where it only makes two bright marks.</li>
                  <li style={{ marginTop: 8 }}><strong>A fitting rated for the spot.</strong> A covered sit-out and an open balcony need different ratings. Take the number from the <Link href="/guides/ip-rating-for-outdoor-lights" style={{ color: "var(--gold)" }}>IP rating chart for outdoor lights</Link>. Where it suits: an open balcony most of all, and a covered sit-out where the monsoon blows in from one side.</li>
                  <li style={{ marginTop: 8 }}><strong>A timer or a dusk sensor, if you want one.</strong> The light comes on at dusk without a walk to the switch. Where it suits: the facade and the gate. A switch by the door is fine for the seat.</li>
                  <li style={{ marginTop: 8 }}><strong>Fairy lights for festivals only.</strong> Fine for a festival or a wedding, but they do not light the seat, the door, or the steps. Where it suits: any balcony, after the useful light is in.</li>
                </ol>
                <h3 style={{ marginTop: 24 }}>Balcony light design for a small flat balcony</h3>
                <p style={{ marginTop: 12 }}>Use one wall light that lights the floor and the chair, not the neighbour. If rain reaches that wall, it needs an outdoor-rated fitting, so check the rating in the IP guide. Skip the floodlight. It lights the road and the window next door more than your chair. When you shop for balcony lights, ask for the rating with the photo. The honest drawback: one wall light will not reach every plant pot. Add a planter light only if a point was planned for it.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Covered sit-out vs an open balcony: what is the difference?</h2>
              <div>
                <p>Rain reaches them differently, so they need different fittings. A sit-out under a slab gets splashes and blown spray. An open balcony, a terrace, or the sides of a courtyard open to the sky take driven monsoon rain from the side. A fitting that is fine under the slab can fail on an open wall.</p>
                <p style={{ marginTop: 16 }}>The rating number for each spot, and what to do when a spot sits between two, is in the <Link href="/guides/ip-rating-for-outdoor-lights" style={{ color: "var(--gold)" }}>IP rating chart for lights</Link>. Mark each point as covered or open on the drawing, then take the number from that guide. Check that the rating is printed on the fitting or its data sheet before it goes up.</p>
                <p style={{ marginTop: 16 }}>One honest drawback: a covered sit-out often looks more open than it is. If the monsoon blows in from one side, treat that wall as open.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Facade lighting design: what is an up-down light?</h2>
              <div>
                <p>An up-down light is a wall light that throws light both up and down the wall from one fitting. On a facade it is used to graze the wall: the light runs along the surface and shows the texture of laterite, plaster, or timber. It is not a floodlight.</p>
                <p style={{ marginTop: 16 }}>A floodlight on a pole or a parapet lights the whole front at once. It also lights the road, the neighbour&apos;s bedroom window, and the eyes of anyone at the gate. A graze stays on your wall.</p>
                <p style={{ marginTop: 16 }}>A few plain rules for the facade:</p>
                <ul className="check-list" style={{ marginTop: 16 }}>
                  <li><span className="tick">✓</span>Keep it soft. A little light on the front goes a long way.</li>
                  <li><span className="tick">✓</span>Aim it at the wall, and keep the beam off windows, yours and the neighbour&apos;s.</li>
                  <li><span className="tick">✓</span>Use a warm white that matches the sit-out, so the house front and the sitting area look like one house. The colour numbers are in <Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>colour of light</Link>.</li>
                  <li><span className="tick">✓</span>Put the facade on its own switch or timer, so it can stay off on a normal night.</li>
                </ul>
                <p style={{ marginTop: 16 }}>The facade faces the weather more than any other part of the house, so the fitting needs the right rating for an open wall. That is in the IP guide linked above.</p>

                <figure style={{ marginTop: 24, marginBottom: 0 }}>
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "1 / 1",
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
                <h3 style={{ marginTop: 24 }}>Outdoor wall light design: up-down or down-only?</h3>
                <p style={{ marginTop: 12 }}>An up-down light grazes the wall and shows its texture, so it suits laterite, stone, or a pair of columns. A down-only light lights the floor and the door, which is what an entrance needs most. Aim both at your own wall, never at the road. The types of wall light, and where each one fails, are in the <Link href="/guides/wall-lighting-design" style={{ color: "var(--gold)" }}>wall lighting design guide</Link>.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Gate and compound wall light design</h2>
              <div>
                <p>Good compound wall light design starts at the gate: light it so you can see who is there. From the door, the latch, the bell, and a visitor&apos;s face should all be clear. Good gate lighting design is less about the fitting and more about where it sits and where it points.</p>
                <ul className="check-list" style={{ marginTop: 16 }}>
                  <li><span className="tick">✓</span><strong>Gate pillars.</strong> Fix a pillar light on top of each pillar, or a wall light on the inner face. Aim it at the gate and the ground in front of it.</li>
                  <li><span className="tick">✓</span><strong>No glare.</strong> The facade rule applies here too. The light should not shine into the road or into the eyes of someone standing at the gate.</li>
                  <li><span className="tick">✓</span><strong>House number.</strong> A small light on the number helps a visitor or a delivery rider find the right house at night.</li>
                  <li><span className="tick">✓</span><strong>Compound wall.</strong> Space the lights evenly along the wall and keep them low and soft. A calm, even line looks better than a few bright spots.</li>
                </ul>
                <p style={{ marginTop: 16 }}>You can switch the gate lights from inside the house, put them on a timer, or use a dusk sensor. Each works. The choice is yours.</p>
                <p style={{ marginTop: 16 }}>The honest drawback is distance. The gate sits at the far end of the plot, so the cable to the pillars must go in before the compound wall is plastered and before the paving is laid. Miss it, and the paving comes up later.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>What is elevation lighting, and how much does a house front need?</h2>
              <div>
                <p>In India, &quot;elevation&quot; means the front of the house, the face you see from the gate. Elevation lighting is the light on that face. Most house fronts need less of it than people expect. Build it up in layers:</p>
                <ol style={{ marginTop: 16, paddingLeft: 20, listStyle: "decimal" }}>
                  <li style={{ marginTop: 8 }}><strong>The entrance first.</strong> The front door, the sit-out, and the steps, as in the first section. This is the light you use every night. For the steps up to the door, see <Link href="/guides/staircase-lighting-design" style={{ color: "var(--gold)" }}>staircase lighting design</Link>.</li>
                  <li style={{ marginTop: 8 }}><strong>Then a soft graze on a few vertical parts.</strong> A pair of columns, a feature wall, or a tall window bay. Use the up-down light described above. Pick a few, not every wall.</li>
                  <li style={{ marginTop: 8 }}><strong>Nothing that floods the road.</strong> If light spills past the gate, the front is over-lit.</li>
                </ol>
                <p style={{ marginTop: 16 }}>Keep one warm white across the whole front, gate pillars included, so it reads as one house. The numbers are in <Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>warm white vs cool white</Link>.</p>
                <p style={{ marginTop: 16 }}>In Kerala, many fronts have laterite or stone cladding. A rough surface like this takes a graze well, because the light picks out the texture. Sloping tiled roofs are usually left unlit. The light stays on the walls below.</p>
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
                      src={GATE_IMAGE}
                      alt={GATE_ALT}
                      fill
                      sizes="(max-width: 760px) 100vw, 640px"
                    />
                  </div>
                </figure>
                <p style={{ marginTop: 16 }}>One drawback to plan for: each lit element needs its own point, laid before the plaster. So decide the elevation lighting while the front is still on the drawing, not after it is painted.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Which finishes last near the sea?</h2>
              <div>
                <p>The rating keeps water and dust out of the fitting. It says nothing about salt air eating the body, the screws, or the bracket. In Kochi, Kannur, Kozhikode, or anywhere on the coast, ask for the finish and the fixings as well as the rating.</p>
                <p style={{ marginTop: 16 }}>Which metals hold up, how close to the sea, is in <Link href="/guides/coastal-lighting-kerala" style={{ color: "var(--gold)" }}>coastal lighting in Kerala</Link>. Read it before you pick a finish for a sea-facing balcony. A fitting that looks right in a dry showroom can look tired after a couple of monsoons on the coast.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>When should outdoor points be decided?</h2>
              <div>
                <p>Before the plaster and the paving. The facade, the steps, the gate, and the sit-out need wires and boxes laid while the walls and the floor are still open. After that, adding a point means cutting plaster or lifting tiles.</p>
                <p style={{ marginTop: 16 }}>The outside belongs in the same drawing as the rooms inside, with its own circuits. How the whole house plan fits together is in <Link href="/guides/home-lighting-design" style={{ color: "var(--gold)" }}>home lighting design</Link>.</p>
              </div>
            </div>
            <div className="register-row">
              <h2>Ready outdoor fittings, or a plan for the house?</h2>
              <div>
                <p>If you only need a wall light for the sit-out or a light by the door, look at ready outdoor fittings at <a href={CELESTIAL} target="_blank" rel="noopener noreferrer">Celestial Lights, our sister store</a>. Ask for the rating and the finish with the photo. Celestial gives wholesale best rates and can match any quote.</p>
                <p style={{ marginTop: 16 }}>If you are lighting the facade, the balcony, the steps, the gate, and the garden together, Elor can draw it as one plan, with each point marked before the plaster.</p>
                <p style={{ marginTop: 16 }}>If the walls are still open, <Link href="/consultation" style={{ color: "var(--gold)" }}>book a lighting consultation</Link> and plan the outside with the rest of the house.</p>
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
                <details className="faq-item" name="outdoor-balcony-lighting-kerala-faq">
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
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <h2 className="h-lg">More guides</h2>
          <p className="lede" style={{ marginTop: 16 }}>
            <Link href="/guides/ip-rating-for-outdoor-lights" style={{ color: "var(--gold)" }}>IP ratings for outdoor lights</Link> ·             <Link href="/guides/coastal-lighting-kerala" style={{ color: "var(--gold)" }}>Coastal lighting in Kerala</Link> ·             <Link href="/guides/home-lighting-design" style={{ color: "var(--gold)" }}>Home lighting design</Link> ·             <Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>Colour of light</Link> · <Link href="/guides/staircase-lighting-design" style={{ color: "var(--gold)" }}>Staircase lighting design</Link> · <Link href="/guides/wall-lighting-design" style={{ color: "var(--gold)" }}>Wall lighting design</Link> ·             <Link href="/guides" style={{ color: "var(--gold)" }}>All lighting guides</Link>
          </p>
        </div>
      </section>

      <RelatedGuides currentSlug="outdoor-balcony-lighting-kerala" />
    </>
  );
}
