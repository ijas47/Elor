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

const TITLE = "Shop Lighting Design in India: Light the Product";
const H1 = "Shop lighting design: light the product, not the ceiling";
const CRUMB = "Shop lighting design";
const DESC =
  "Shop lighting design for India: layer the light, put accent on displays, pick true colour for what you sell, and plan it before the ceiling closes.";
const PATH = "/guides/shop-lighting-design";
const HERO_IMAGE = "/images/guides/shop-lighting-design/shop-lighting-diagram.webp";
const HERO_ALT =
  "Shop lighting design: general light, accent light on displays and the back wall, and a lit shopfront";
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
  { q: "How much light does a shop need?", a: "There is no single number. It depends on what you sell, the size of the shop and how bright the street is outside. The rule that matters more: make displays brighter than the aisle, and keep the general light comfortable for staff. A lighting plan works out the levels for your shop." },
  { q: "Warm or cool white for a clothes shop?", a: "For clothes, true colour matters more than warm or cool. Pick fittings with high colour rendering (our colour guide suggests CRI 90 for retail) in a neutral to warm white. Use the same white in the trial rooms." },
  { q: "Can I keep my existing downlights and add accent light?", a: "Often, yes. Switch off or dim some of the downlights to soften the general layer, then add track or adjustable spots on the displays and the back wall. If the existing downlights glare, deal with that first." },
  { q: "Do you work on shops outside Kerala?", a: "Yes. Your shop can be anywhere in India. We can hold the consultation on video, or you can visit our Kannur store." }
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
  datePublished: "2026-12-08",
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
    images: [{ url: HERO_IMAGE, width: 1200, height: 800, alt: HERO_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
  },
};

export default function ShopLightingDesignGuide() {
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
            <p className="lede" style={{ marginTop: 22 }}>
              <Bold text={"**Short answer:** Good shop lighting design lights the product, not the ceiling. Use a soft general layer so the floor is comfortable, accent light on displays and the back wall so the eye moves in, and fittings with true colour. Plan the display units and the lights together, before the false ceiling closes."} />
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"Most shops in India are lit the same way: a grid of downlights, all alike, all on. The floor is bright. The products are not. This guide is for shop and showroom owners who want the stock to look right and the staff to be comfortable through a long trading day. It is also for the interior designers and architects who fit those shops out ([how we work with architects and designers](/for/architects-and-designers))."} />
            </p>
            <p className="lede" style={{ marginTop: 16 }}>
              <Rich text={"We cover the three layers, the back wall, colour for what you sell, track lights, trial rooms and counters, the shopfront at night, and when to plan it all. Restaurants and offices get a short section near the end."} />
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
            <Row title={"Why do so many shops look flat?"}>
              <Para first text={"A full grid of downlights lights the floor and the tops of people's heads. The displays get the same light as the aisle, so nothing stands out and the eye has nowhere to go. Shoppers see a bright room and miss the stock."} />
              <Para text={"Bare downlights can also glare. A customer looking up at a high shelf, or a cashier facing the door, gets the bright source in the eye. Our guide on [why a downlight glares](/guides/why-downlights-glare) explains what causes it and how to avoid it."} />
              <Para text={"The fix is contrast. Displays should be brighter than the aisle around them. Everything below builds on that one idea."} />
            </Row>
            <Row title={"What are the three layers of shop lighting?"}>
              <Para first text={"A well-lit shop has three layers, each planned and switched on its own."} />
              <Bullets items={["**General light.** Even, soft and free of glare. Staff work under it for the whole trading day, so it has to be easy on the eyes. It does not need to be very bright, because the displays carry the brightness.", "**Accent light.** Narrow beams on displays, mannequins, feature shelves and the back wall. This is the layer that shows off the product.", "**Decorative light.** One feature piece at the entrance or above the cash counter: a chandelier, a pendant group, or a piece made for your brand. We make [custom pieces from a photo, render or sketch](/customisation)."]} />
              <Para text={"Keep the layers on separate circuits. Then you can turn the general light down after dark and let the displays and the shopfront do the work."} />
            </Row>
            <Row title={"Why light the back wall first?"}>
              <Para first text={"A lit back wall pulls people in. When the far wall glows, the shop looks deeper, and shoppers walk past the front displays to reach it. A dark back wall makes the shop feel shallow and closed."} />
              <Para text={"Wash the back wall with an even spread of light from fittings set a little away from it. Our [wall lighting design guide](/guides/wall-lighting-design) shows the method for homes, and it works the same on a wall of shelves or a panel with your shop's name."} />
              <Para text={"Light shelves from the front edge, not from straight above. Light from above throws the top shelf's shadow onto the one below it. A strip along the front edge of each shelf, aimed back at the stock, lights every row. It is the same idea as our [wardrobe lighting guide](/guides/wardrobe-lighting-design), on a bigger scale."} />
            </Row>
            <Row title={"What colour of light suits what you sell?"}>
              <Para first text={"Pick the colour of light for the product, then keep it the same across each section so nothing looks odd next to its neighbour. Colour rendering matters as much as the colour itself. A fitting with poor colour rendering makes fabric look dull and gold look flat. Our [colour of light guide](/guides/colour-of-light) asks for CRI 90 in retail and explains Kelvin and CRI in detail."} />
              <Bullets items={["**Textiles and sarees.** True colour comes first. A customer matching a blouse piece to a saree needs to see the real shade. Use fittings with high colour rendering in a neutral to warm white, and don't mix different whites in one section. On a big saree floor, like many in Kerala, one row of mismatched lights can make the reds on that wall read brown.", "**Jewellery and gold.** Here you have a choice. Warm white makes yellow gold look rich. Neutral white suits diamonds and silver. You can split the counters: warm over gold, neutral over diamonds and silver. Small, narrow light sources make stones sparkle. Large, soft panels don't.", "**Sweets and bakery.** Warm white makes food look fresh and inviting. Cool white makes it look cold.", "**Electronics and mobiles.** Neutral white looks clean and shows true finishes.", "**Furniture showrooms.** Warm white on wood and fabric, as in a home, so the buyer can picture the piece in their own living room."]} />
            </Row>
            <Row title={"Why use track lights in a shop?"}>
              <Para first text={"Displays move. The season changes, a new range comes in, a mannequin shifts to the other side. Fixed downlights stay where they were cut into the ceiling. Track lights with adjustable heads follow the stock: slide a head along the track, turn it, and aim it at the new display."} />
              <Para text={"The trade-off is the look. Track is visible, and some owners want a clean ceiling. A middle path is track over the displays that change and recessed fittings over the aisles. Our [track lighting guide](/guides/track-lighting) covers the basics."} />
            </Row>
            <Row title={"How should you light trial rooms, the cash counter and mirrors?"}>
              <Para first text={"Light the face from the front and the sides. A single light straight overhead throws shadows under the eyes and chin, and nobody wants to buy a kurta when they look tired in the mirror."} />
              <Para text={"In trial rooms, put light on both sides of the mirror or around it. Use the same white as the shop floor, so the colour the customer saw outside is the colour they see inside. At the cash counter, light the counter top and the cashier's face from the front. It is the same advice we give for bathroom and bedroom mirrors at home."} />
            </Row>
            <Row title={"How do you light the shopfront and signboard at night?"}>
              <Para first text={"The shopfront has to read from the road. People decide in a second whether to stop, often from a moving bike or car."} />
              <Bullets items={["**Light the window display.** A lit window shows what you sell when the street is dark.", "**Light the signboard without glare.** The sign should be easy to read, not blinding. A board lit evenly reads better than one with bright spots and dark corners.", "**Use outdoor-rated fittings for an open front.** Rain, dust and damp reach the fittings at an open shopfront, and a Kerala monsoon will find any weak one. Check the IP rating. Our [IP rating guide](/guides/ip-rating-for-outdoor-lights) explains which number suits which spot."]} />
            </Row>
            <Row title={"What about restaurants and offices?"}>
              <p>
                <Bold text={"**Restaurants.** Lower, warmer light on the tables makes food look good and lets people relax. The kitchen and service areas need brighter, even light so staff can work safely. Plan and switch the two zones separately."} />
              </p>
              <p style={{ marginTop: 16 }}>
                <Bold text={"**Offices.** Even, glare-free light on desks and screens matters most. Avoid bright fittings that reflect in monitors, and give meeting rooms their own dimming."} />
              </p>
              <Para text={"Both need a plan of their own. [Book a consultation](/consultation) for the full plan."} />
            </Row>
            <Row title={"When should you plan shop lighting?"}>
              <Para first text={"Plan it with the fit-out, before the false ceiling and the joinery close. Draw the display units, shelves and lights together, so each accent light lands on a display and each shelf has its wiring in place. Once the ceiling is closed and the units are built, moving a light means cutting the ceiling or redoing woodwork."} />
              <Para text={"We write the lighting plan in DIALux, fitting by fitting, with positions, colour of light and dimming zones. [How a lighting plan is built](/guides/how-a-lighting-plan-is-built) walks through the steps. For a chain, or a shop on several floors, our factory can repeat a piece across floors without the scheme changing on site. One plan, one supplier. If you want a designer on the whole job, see our [lighting designer service](/lighting-designer)."} />
            </Row>
            <Row title={"Where do you get the fittings for a shop fit-out?"}>
              <Para first text={"Ready fittings are at [Celestial Lights, our sister store](https://www.celestiallights.in), at wholesale best rates, and we can match any quote. Custom pieces for the entrance or the counter are made to order through [customisation](/customisation). Design services are free*."} />
              <Para text={"You can see fittings at the Celestial Lights store in Kannur, Philips Building, 670005, open Monday to Saturday, 9:30 AM to 8:30 PM. Our Kozhikode and Kochi stores are opening soon."} />
            </Row>
            <Row title={"The short version"}>
              <Para first text={"Put the light on the product. Keep the general light soft, make displays and the back wall brighter, match the white to what you sell, and light the front for the road. The honest catch: this takes more thought than a grid of downlights, and it means fixing the display layout earlier than most owners like. That is still far easier than cutting open a finished ceiling later."} />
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
                <details className="faq-item" name="shop-lighting-design">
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
            <Bold text={"**Planning a shop or showroom?** [Book a consultation](/consultation) and send us your floor plan."} />
          </p>
          <h2 className="h-lg" style={{ marginTop: 40 }}>Related guides</h2>
          <p className="lede" style={{ marginTop: 16 }}>
            <span key="/guides/track-lighting">
              {""}<Link href="/guides/track-lighting" style={{ color: "var(--gold)" }}>Track lighting</Link>
            </span>
            <span key="/guides/colour-of-light">
              {" · "}<Link href="/guides/colour-of-light" style={{ color: "var(--gold)" }}>Colour of light</Link>
            </span>
            <span key="/guides/wall-lighting-design">
              {" · "}<Link href="/guides/wall-lighting-design" style={{ color: "var(--gold)" }}>Wall lighting design</Link>
            </span>
            <span key="/guides/how-a-lighting-plan-is-built">
              {" · "}<Link href="/guides/how-a-lighting-plan-is-built" style={{ color: "var(--gold)" }}>How a lighting plan is built</Link>
            </span>
            <span key="/guides">
              {" · "}<Link href="/guides" style={{ color: "var(--gold)" }}>All lighting guides</Link>
            </span>
          </p>
        </div>
      </section>

      <RelatedGuides currentSlug="shop-lighting-design" />
    </>
  );
}
