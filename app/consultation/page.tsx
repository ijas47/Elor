import type { Metadata } from "next";
import { GuideLinks } from "@/components/ui/GuideLinks";
import Image from "next/image";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ConsultForm } from "@/components/sections/ConsultForm";
import { Icon, type IconName } from "@/components/ui/Icon";

const DESC =
  "Book a lighting design consultation with Elor. Your first session is free, at your site, at our Kannur store, or over video. Design services are free*.";

export const metadata: Metadata = {
  title: "Lighting Design Consultation",
  description: DESC,
  alternates: { canonical: "/consultation" },
  openGraph: {
    title: "Lighting Design Consultation",
    description: DESC,
  },
  twitter: {
    description: DESC,
  },
};

const faqs = [
  // Also serialized into FAQPage schema below. Keep questions/answers in sync
  // with what's actually asked on the page.
  { q: "Is the consultation really free?", a: "Yes. The first session, at your site, at our Kannur store, or over video, is free and carries no obligation. You only pay if you choose to go ahead. The Calicut and Kochi centres are opening soon." },
  { q: "Do I have to buy everything from you?", a: "No. When the lights are ours, one team owns quality, pricing and the warranty. We install custom lights and give installation support for everything else." },
  { q: "Can you work with my architect or interior designer?", a: "Absolutely. We work alongside architects and designers constantly, reading drawings, improving them, and coordinating on site so the scheme lands the way it was designed." },
  { q: "Do you install the lights?", a: "We install custom lights and give installation support for everything else." },
  { q: "Do you work outside Kerala?", a: "Yes. The experience centres and the office are in Kerala. We design for any site in India and supply our own fittings. We install custom lights and give installation support for everything else. The plan can start on a video call." },
];

const audiences = [
  { icon: "ruler", h: "Architects & designers", p: "The fixture in the drawing does not exist in a catalogue, and the ceiling is about to close. Send the drawing. We write the plan, supply the schedule, and make the piece." },
  { icon: "spark", h: "Owners who are building", p: "You are about to live with whatever the electrician put on the plan. We decide how each room should feel at night, then supply it, from basic fittings to the chandelier." },
  { icon: "shield", h: "Commercial projects", p: "A hotel, a shop, a clinic. One plan, one supplier, and a factory that can repeat a piece across floors without the scheme changing on site." },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Lighting Design Consultation",
  serviceType: "Interior lighting design consultation",
  provider: { "@type": "Organization", name: site.name, url: site.domain },
  areaServed: "IN",
  description:
    "A lighting design consultation covering the whole space fixture-by-fixture, with supply from Elor's own range. Your first session is free. Design services are free*.",
  url: `${site.domain}/consultation`,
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

export default async function Consultation({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const query = await searchParams;
  const initial = query.sent === "1" ? "sent" : query.error === "1" ? "error" : "idle";
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([{ name: "Consultation", path: "/consultation" }])),
        }}
      />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: "Consultation", path: "/consultation" }]} />
          <Reveal as="span"><span className="eyebrow">Consultation & implementation</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="h-xl" style={{ marginTop: 18, maxWidth: "16ch" }}>
              The first session is <span className="serif-i">free.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede">
              Book it at your site, at our Kannur store, or on video. The
              Calicut and Kochi centres are opening soon. You pay only if you ask us to go
              ahead. We install custom lights and give installation support
              for everything else. You can also <a href="/lighting-designer">work with a lighting designer</a> on the whole job.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Method */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Stagger className="journey">
            {[
              { h: "Consult", p: "Free first session at your site, at the Kannur store, or on video. We listen before we recommend." },
              { h: "Design", p: "A fixture-by-fixture plan: positions, colour temperature, dimming zones and a transparent estimate." },
              { h: "Supply", p: <>From our own range, see it glowing in-store before you commit. Delivered pan-India. Ready fittings are at{" "}
                <a href="https://www.celestiallights.in" target="_blank" rel="noopener noreferrer">Celestial Lights, our sister store</a>
                , at wholesale best rates.</> },
              { h: "Install", p: "We install custom lights and give installation support for everything else. One point of contact, one warranty." },
            ].map((s) => (
              <StaggerItem key={s.h}>
                <div className="j-step"><h3>{s.h}</h3><p>{s.p}</p></div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Audiences */}
      <section className="sec glow-top">
        <div className="wrap">
          <div className="sec-head">
            <div className="stack-sm">
              <Reveal as="span"><span className="eyebrow">Who we work with</span></Reveal>
              <Reveal delay={0.06}><h2 className="h-lg">Built for how you<br />actually decide.</h2></Reveal>
            </div>
          </div>
          <Stagger className="pillars">
            {audiences.map((a) => (
              <StaggerItem key={a.h}>
                <div className="pillar">
                  <div className="pillar-ico"><Icon name={a.icon as IconName} /></div>
                  <h3>{a.h}</h3>
                  <p>{a.p}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Split with photo + form */}
      <section className="sec" id="form">
        <div className="wrap">
          <div className="split">
            <div>
              <Reveal as="span"><span className="eyebrow">Book your session</span></Reveal>
              <Reveal delay={0.06}><h2 className="h-lg" style={{ marginTop: 18 }}>Tell us about<br />your space.</h2></Reveal>
              <Reveal delay={0.12}>
                <p className="lede" style={{ marginTop: 20 }}>
                  A few details is all we need to prepare. The request comes
                  straight to the studio by email. Photos and floor plans are
                  still fastest on WhatsApp.
                </p>
              </Reveal>
              <Reveal delay={0.16} className="split-media frame" >
                <Image src="/lifestyle/hero-4.jpg" alt="A crystal ceiling light over a curved sofa, with wood-lined lift doors behind" fill sizes="(max-width: 1020px) 100vw, 50vw" style={{ objectFit: "cover" }} />
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <ConsultForm initial={initial} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec glow-top">
        <div className="wrap">
          <Reveal><h2 className="h-lg" style={{ textAlign: "center", marginBottom: 56 }}>Questions, answered</h2></Reveal>
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="faq-item" name="consult-faq">
                  <summary>{f.q}</summary>
                  <p className="faq-a">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <GuideLinks />
    </>
  );
}
