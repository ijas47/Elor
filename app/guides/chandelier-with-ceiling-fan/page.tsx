import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { guideDates } from "@/lib/guides";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";

const TITLE = "Chandelier With Fan: Clearance and 4 Layouts";
const DESC = "Can you put a chandelier with fan in one room? Yes, on separate points. See the clearance in numbers, four layouts that work and the wiring rule.";
const PATH = "/guides/chandelier-with-ceiling-fan";
const CELESTIAL = "https://www.celestiallights.in";
const { updated: UPDATED, modified: MODIFIED } = guideDates(PATH);
const HERO_IMAGE = "/images/guides/chandelier-with-ceiling-fan/gold-drop-chandelier.webp";
const HERO_ALT = "Gold chandelier with teardrop-shaped hanging lights beside a window with white curtains";
const DIAGRAM = "/images/guides/chandelier-with-ceiling-fan/chandelier-ceiling-fan-clearance.svg";
const DIAGRAM_ALT = "Top view of a 1200 mm ceiling fan and a 70 cm chandelier, with 600 mm of clear air between the blade circle and the chandelier";
const SECOND_IMAGE = "/images/guides/chandelier-with-ceiling-fan/ring-chandelier-dining-living-room.webp";
const SECOND_ALT = "Chandelier with a lit ring and a round lower panel hanging above a dining table beside a sofa";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 750, height: 802, alt: HERO_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, width: 750, height: 802, alt: HERO_ALT }],
  },
};

const faqs = [
  {
    "q": "Can you put a chandelier and a ceiling fan in the same room?",
    "a": "Yes, but almost never on the same ceiling point. The reliable approach is to offset them: the fan keeps the room's centre, and the chandelier goes over a dining table or seating group, with at least 600 mm of clear air between the fixture's edge and the blade tips."
  },
  {
    "q": "How far should a chandelier be from a ceiling fan?",
    "a": "Measure centre to centre: the fan's blade radius, plus 600 mm, plus the chandelier's own radius. For a common 1200 mm sweep fan and a 70 cm chandelier, that is about 1.55 m between the two ceiling points."
  },
  {
    "q": "Why does my chandelier rattle when the fan is on?",
    "a": "Moving air is catching hanging crystal or glass drops and swinging them against each other. It means the fixture is inside the fan's airflow, even though it clears the blade circle. Either move the fixture further out, or choose a piece with fixed rather than freely hanging elements."
  },
  {
    "q": "Can I run a chandelier off the fan's existing wiring?",
    "a": "No. A fan regulator is a speed controller, not a light dimmer, and the two do different things to the supply. A chandelier needs its own switched circuit, and a dimmable one needs a dimmer matched to its LED drivers. Sharing the point is the most common wiring mistake we are called to fix."
  },
  {
    "q": "Will a fan make a chandelier collect more dust?",
    "a": "Yes, noticeably. Air movement carries dust onto every facet, and crystal shows it faster than metal or glass. If the room has a fan running most of the year, plan on cleaning two or three times a year rather than annually, and favour fixtures whose parts can be wiped in place."
  },
  {
    "q": "Is a fan-light combination a reasonable alternative?",
    "a": "For a bedroom or a small room, often yes. For a room where the fixture is meant to be the visual anchor, no. The integrated lights in fan-light units are sized for utility, not for presence, and you lose the thing you wanted the chandelier for."
  },
  {
    "q": "Can I hang a jhumar in a hall with a ceiling fan?",
    "a": "Yes. Indian halls usually have one central fan point, so leave the fan there and hang the jhumar over the sofa or dining table on a second point. Keep at least 600 mm of clear air between the blade tips and the jhumar, and give the jhumar its own switched circuit."
  }
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Chandelier With Fan: Clearance and 4 Layouts",
      "description": "Can you put a chandelier with fan in one room? Yes, on separate points. See the clearance in numbers, four layouts that work and the wiring rule.",
      "image": site.domain + HERO_IMAGE,
      "author": {
        "@type": "Organization",
        "name": "Elor Lighting",
        "url": "https://www.elorlighting.com"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Elor Lighting",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.elorlighting.com/brand/logo-mark.svg"
        }
      },
      "datePublished": "2026-08-20",
      "dateModified": MODIFIED,
      "mainEntityOfPage": "https://www.elorlighting.com/guides/chandelier-with-ceiling-fan",
      "@id": "https://www.elorlighting.com/guides/chandelier-with-ceiling-fan#article"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.elorlighting.com/guides/chandelier-with-ceiling-fan#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.elorlighting.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Guides",
          "item": "https://www.elorlighting.com/guides"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Chandelier With Fan: Clearance and 4 Layouts",
          "item": "https://www.elorlighting.com/guides/chandelier-with-ceiling-fan"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.elorlighting.com/guides/chandelier-with-ceiling-fan#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can you put a chandelier and a ceiling fan in the same room?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, but almost never on the same ceiling point. The reliable approach is to offset them: the fan keeps the room's centre, and the chandelier goes over a dining table or seating group, with at least 600 mm of clear air between the fixture's edge and the blade tips."
          }
        },
        {
          "@type": "Question",
          "name": "How far should a chandelier be from a ceiling fan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Measure centre to centre: the fan's blade radius, plus 600 mm, plus the chandelier's own radius. For a common 1200 mm sweep fan and a 70 cm chandelier, that is about 1.55 m between the two ceiling points."
          }
        },
        {
          "@type": "Question",
          "name": "Why does my chandelier rattle when the fan is on?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Moving air is catching hanging crystal or glass drops and swinging them against each other. It means the fixture is inside the fan's airflow, even though it clears the blade circle. Either move the fixture further out, or choose a piece with fixed rather than freely hanging elements."
          }
        },
        {
          "@type": "Question",
          "name": "Can I run a chandelier off the fan's existing wiring?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A fan regulator is a speed controller, not a light dimmer, and the two do different things to the supply. A chandelier needs its own switched circuit, and a dimmable one needs a dimmer matched to its LED drivers. Sharing the point is the most common wiring mistake we are called to fix."
          }
        },
        {
          "@type": "Question",
          "name": "Will a fan make a chandelier collect more dust?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, noticeably. Air movement carries dust onto every facet, and crystal shows it faster than metal or glass. If the room has a fan running most of the year, plan on cleaning two or three times a year rather than annually, and favour fixtures whose parts can be wiped in place."
          }
        },
        {
          "@type": "Question",
          "name": "Is a fan-light combination a reasonable alternative?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For a bedroom or a small room, often yes. For a room where the fixture is meant to be the visual anchor, no. The integrated lights in fan-light units are sized for utility, not for presence, and you lose the thing you wanted the chandelier for."
          }
        },
        {
          "@type": "Question",
          "name": "Can I hang a jhumar in a hall with a ceiling fan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Indian halls usually have one central fan point, so leave the fan there and hang the jhumar over the sofa or dining table on a second point. Keep at least 600 mm of clear air between the blade tips and the jhumar, and give the jhumar its own switched circuit."
          }
        }
      ]
    }
  ]
};

export default function CeilingFanGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="page-hero">
        <div className="wrap-tight">
          <Breadcrumbs crumbs={[{ name: "Guides", path: "/guides" }, { name: TITLE, path: PATH }]} />
          <Reveal as="span"><span className="eyebrow">Technical · Updated {UPDATED}</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18 }}>
              {"Chandelier with a ceiling fan: how to fit both in one room"}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede" style={{ marginTop: 22 }}>
              {"Yes, homes across India can use a chandelier with fan in the same room, as long as the two are kept apart. The fan keeps the centre. The chandelier takes a second point at least 600 mm clear of the blade tips, and the two never share a circuit. Ready pieces are at "}<a href={CELESTIAL} target="_blank" rel="noopener noreferrer">{"Celestial Lights"}</a>{". Design services are free*."}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
            <figure style={{ margin: "28px auto", maxWidth: 640 }}>
              <Image src={HERO_IMAGE} alt={HERO_ALT} width={750} height={802} priority sizes="(max-width: 680px) 100vw, 640px" style={{ width: "100%", height: "auto", display: "block", borderRadius: 18 }} />
            </figure>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">{"How far should a chandelier be from a ceiling fan?"}</h2>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"Measure from the centre of the fan to the centre of the chandelier. Add the fan's blade radius, 600 mm of clear air and the chandelier's own radius."}</p>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}><strong>{"Distance between centres = blade radius + 600 mm + fixture radius"}</strong></p>
            <figure style={{ margin: "28px 0" }}>
              <Image src={DIAGRAM} alt={DIAGRAM_ALT} width={1120} height={730} unoptimized style={{ width: "100%", height: "auto", display: "block", borderRadius: 18 }} />
            </figure>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"If the chandelier is any closer, it sits in the air coming from the fan. The distances below are between the two ceiling points."}</p>
            <div className="spec-wrap"><table className="spec-table"><thead><tr><th>{"Fan sweep"}</th><th>{"Blade radius"}</th><th>{"With a 60 cm fixture"}</th><th>{"With a 90 cm fixture"}</th></tr></thead><tbody>
<tr><td>{"900 mm"}</td><td>{"450 mm"}</td><td>{"1.35 m"}</td><td>{"1.50 m"}</td></tr>
<tr><td>{"1200 mm (most common)"}</td><td>{"600 mm"}</td><td>{"1.50 m"}</td><td>{"1.65 m"}</td></tr>
<tr><td>{"1400 mm"}</td><td>{"700 mm"}</td><td>{"1.60 m"}</td><td>{"1.75 m"}</td></tr>
</tbody></table></div>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"A 3.6 × 3.0 m dining room has roughly 1.8 m from centre to the middle of a table set to one side. That is enough for a 1200 mm fan and a 60 cm fixture, and not enough for much more than that."}</p>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"In a small room, the space available may limit you to a smaller chandelier. Use the "}<Link href={"/guides/chandelier-size-calculator"}>{"chandelier size calculator"}</Link>{" to check what size suits your room, then check that size against the fan. For planning the other lights around the table, see our "}<Link href={"/guides/dining-room-lighting-design"}>{"dining room lighting design guide"}</Link>{"."}</p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">{"Which 4 layouts let a chandelier and fan share a room?"}</h2>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"To put a chandelier and ceiling fan in the same room, start with the first layout. It lets you keep the fan where it is."}</p>
            <h3 style={{ marginTop: 32, marginBottom: 12 }}>{"1. Offset: should the fan keep the centre and the chandelier move?"}</h3>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"This is the most common fix and usually the best one. The fan stays on the existing centre point over the seating. The chandelier goes over the dining table, the coffee table or a seating group. Each needs its own ceiling point and its own switch. Most rooms already have a natural second spot, such as the dining table."}</p>
            <h3 style={{ marginTop: 32, marginBottom: 12 }}>{"2. Centre: should the chandelier take the centre and the fans move to the sides?"}</h3>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"Put the chandelier at the centre of the ceiling and a smaller fan (typically 900 mm) on either side, over the areas where people sit. In a wide room, this spreads the air better than a single central fan and leaves the centre free for the chandelier. You will have to pay for a second fan and add two more ceiling points."}</p>
            <h3 style={{ marginTop: 32, marginBottom: 12 }}>{"3. Replace: should you replace the ceiling fan instead?"}</h3>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"Wall-mounted fans, tower fans or a ducted system remove the conflict completely. Consider this for a formal dining room or a double-height foyer, where a ceiling fan was never going to work well. Air thrown from a 5 m ceiling does very little at head height."}</p>
            <h3 style={{ marginTop: 32, marginBottom: 12 }}>{"4. Above the sweep: can the chandelier hang above the fan?"}</h3>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"This works only in a double-height space where the fan hangs low on a downrod and a compact chandelier sits well above the blades. There must be a large vertical gap between them, and the chandelier should have no loose drops. A standard 3 m room is not tall enough. Of all four layouts, this one most often ends with a chandelier that rattles and swings."}</p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">{"Where should a jhumar go in a hall with a fan?"}</h2>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"When planning a fan jhumar design for a hall, start with the fan. Indian halls usually have one fan point in the centre. Keep the fan there and offset the jhumar over the sofa or the dining table. If you want the jhumar in the centre, you can use two smaller fans on either side, as in layout 2."}</p>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"For example, say the hall and dining area share one space in a Kerala home. Leave the fan over the sofa and hang the jhumar over the dining table, using the formula above. These spacing rules apply to homes across India."}</p>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"For a hall with a fan, choose a jhumar whose parts are fixed to the frame. Loose hanging drops catch the moving air and swing into each other, which makes a rattling noise even when the jhumar clears the blades. You can compare these styles in our guide to "}<Link href={"/guides/crystal-vs-glass-chandelier"}>{"crystal and glass chandeliers"}</Link>{", or browse "}<Link href={"/guides/chandelier-for-living-room"}>{"jhumar designs for a living room"}</Link>{". Our "}<Link href={"/guides/living-room-lighting-design"}>{"living room lighting design guide"}</Link>{" covers the other lights in the hall."}</p>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"A fan also carries dust onto the jhumar, so expect to clean it more often than you would in a room without a fan."}</p>
            <figure style={{ margin: "28px auto", maxWidth: 640 }}>
              <Image src={SECOND_IMAGE} alt={SECOND_ALT} width={1200} height={1480} sizes="(max-width: 680px) 100vw, 640px" style={{ width: "100%", height: "auto", display: "block", borderRadius: 18 }} />
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">{"What about a fan with a chandelier built in?"}</h2>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"A fan with a chandelier built in is a different product: a ceiling fan with a light fitted to it. This guide covers a separate chandelier and a separate ceiling fan. With two separate fixtures, each has its own switch."}</p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">{"How should a chandelier and fan be wired?"}</h2>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"Give the chandelier its own switched circuit and its own anchor in the concrete ceiling."}</p>
            <ul className="check-list">
<li><span className="tick" aria-hidden="true">✓</span><span><strong>{"Separate wiring:"}</strong>{" A fan regulator controls the fan's speed. It is not a dimmer. A chandelier needs its own switched circuit, and a dimmable chandelier needs a dimmer that matches its LED drivers."}</span></li>
<li><span className="tick" aria-hidden="true">✓</span><span><strong>{"Plan ahead:"}</strong>{" Mark the second ceiling point before the false ceiling is closed. Adding wiring later means opening and refinishing the gypsum ceiling."}</span></li>
<li><span className="tick" aria-hidden="true">✓</span><span><strong>{"Separate anchor:"}</strong>{" Fix the chandelier into the RCC slab, never into the false ceiling or the fan's existing hook. A fan hook is rated for a fan, and most chandeliers are heavier. Our "}<Link href={"/guides/false-ceiling-chandelier-weight"}>{"guide to chandelier weight on a false ceiling"}</Link>{" explains the anchor."}</span></li>
</ul>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">{"What should you draw before building a new house or false ceiling?"}</h2>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"Draw the second ceiling point now, while the plan can still change. Put both points on the ceiling drawing before the false ceiling goes up, and send us the plan through our "}<Link href={"/consultation"}>{"lighting consultation page"}</Link>{" if you want help placing them. If the ceiling is already finished, read "}<Link href={"/guides/false-ceiling-chandelier-weight"}>{"how to support a chandelier from a false ceiling"}</Link>{" before adding a new point."}</p>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"See photos of chandeliers and other lights in our "}<Link href={"/collections"}>{"lighting collections"}</Link>{". If you want a piece made to your own design, see our "}<Link href={"/customisation"}>{"custom chandeliers"}</Link>{"."}</p>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">{"What is the first step before choosing a spot?"}</h2>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}>{"Write down the fan's sweep and the width of the chandelier you like, then measure the distance between the centre of the fan and the spot you have in mind. If that distance is too short, choose a smaller fixture or another layout before you call the electrician."}</p>
            <p className="lede" style={{ marginTop: 16, maxWidth: "none" }}><strong>{"Send us the ceiling, and we'll plan the points."}</strong>{" It is easiest before the false ceiling goes up, and still workable after. A photo and the room dimensions are enough to start. "}<Link href={"/consultation"}>{"Book a consultation"}</Link>{" or use the "}<Link href={"/guides/chandelier-size-calculator"}>{"calculator for choosing a chandelier size"}</Link>{"."}</p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><h2 className="h-lg" style={{ textAlign: "center", marginBottom: 56 }}>{"What else do people ask about chandeliers and ceiling fans?"}</h2></Reveal>
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="faq-item" name="ceiling-fan-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap-tight">
          <Reveal>
            <h2 className="h-lg">{"Which other lighting guides can help?"}</h2>
            <ul className="check-list">
<li><span className="tick" aria-hidden="true">✓</span><span><Link href={"/guides/how-to-clean-a-crystal-chandelier"}>{"How to Clean a Crystal Chandelier"}</Link></span></li>
<li><span className="tick" aria-hidden="true">✓</span><span><Link href={"/guides/ip-rating-for-outdoor-lights"}>{"Outdoor Light IP Ratings: IP65 vs IP66 Chart"}</Link></span></li>
<li><span className="tick" aria-hidden="true">✓</span><span><Link href={"/guides/ceiling-and-lighting-design"}>{"False Ceiling Lights: Design Ideas for India"}</Link></span></li>
</ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
