/** The Kannur store is open. The Kochi and Kozhikode stores are opening soon.
 * Live Kannur copy is in app/stores/kannur/page.tsx. The Kannur record below
 * is unused by routing and must not be treated as the page source. */
export type StoreCity = "Kannur" | "Kochi" | "Kozhikode";

export interface StoreCityFAQ {
  q: string;
  a: string;
}

export interface StoreCityCopy {
  city: StoreCity;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroLede: string;
  heroImage: string;
  intro: string;
  whyUs: string[];
  faqs: StoreCityFAQ[];
}

export const storeCities: Record<StoreCity, StoreCityCopy> = {
  Kannur: {
    city: "Kannur",
    metaTitle: "Celestial Lights Kannur",
    metaDescription:
      "Celestial Lights Kannur: chandelier store and experience centre. Custom design and fabrication plus the ready collection, installed by us. Walk in or book.",
    heroHeadline: "Custom Chandeliers & Lighting Design in Kannur",
    heroLede:
      "A Celestial Lights store and experience centre in Kannur. Lighting plans for architects and owners who are building, the ready range on the floor, and custom chandeliers made in our factory.",
    heroImage: "/lifestyle/hero-4.jpg",
    intro:
      "The ready fittings are on the floor. A custom piece starts from a photo, a render, or a sketch, and we measure the ceiling before we build. Most custom pieces take 3 to 6 weeks after the brief is agreed.",
    whyUs: [
      "Custom chandeliers built from a photo, render or sketch, fabricated in crystal, glass, metal or acrylic",
      "Ready fittings from Celestial Lights, our sister store, on the showroom floor to see and take home, at wholesale best rates",
      "Design services are free*, at the Kannur store, at your site, or over video",
      "We install custom lights and give installation support for everything else, with up to 5-year warranty",
    ],
    faqs: [
      { q: "Do you only serve Kannur, or the wider district?", a: "The Kannur store serves the whole district and nearby towns for consultation and installation support. We install custom lights and give installation support for everything else. We deliver pan-India from the Kannur store, and by phone or online order. The Kochi and Kozhikode stores are opening soon." },
      { q: "Can I just walk in, or do I need an appointment?", a: "Walk-ins are welcome during store hours. Booking a consultation ahead means we can prepare mood boards and a cost range before you arrive." },
      { q: "Is everything in the Kannur store made to order?", a: "No. Ready fittings from Celestial Lights, our sister store, are on the floor to see and buy on the spot, at wholesale best rates, alongside taking custom briefs for anything you can't find on the floor." },
      { q: "How long does a custom piece take from the Kannur store?", a: "Most custom pieces are designed, fabricated and installed within 3 to 6 weeks of your consultation." },
    ],
  },
  Kochi: {
    city: "Kochi",
    metaTitle: "Kochi Lighting Store, Opening Soon",
    metaDescription:
      "Elor's Kochi lighting store in Kadavanthra is opening soon. Until then, visit Celestial Lights in Kannur, or book a consultation.",
    heroHeadline: "The Kochi Lighting Store Is Opening Soon",
    heroLede:
      "The Elor lighting store and experience centre in Kadavanthra, Kochi, is opening soon. It is not open for visits yet, and there is no opening date to share. To see lights in person today, go to the Celestial Lights store in Kannur, or book a consultation.",
    heroImage: "/work/w4-lounge.jpg",
    intro:
      "Kochi is a city of apartments, villas, hotels and offices. While the store gets ready, we still design and make lighting for Kochi projects, with the first session at your site or on video. Ready fittings are at Celestial Lights, our sister store, at wholesale best rates.",
    whyUs: [
      "Custom chandeliers made from a photo, render or sketch, in crystal, glass, metal or acrylic",
      "Design services are free*, at your site or over video",
      "We install custom lights and give installation support for everything else",
      "Project pricing and phased delivery for hotels, retail and office fit-outs, as well as homes",
    ],
    faqs: [
      { q: "Is the Kochi store open?", a: "Not yet. The Kochi store is opening soon, and there is no opening date to share. Until then, the Celestial Lights store in Kannur is open, or you can book a consultation at your site or on video." },
      { q: "Where can I see lights in person now?", a: "At the Celestial Lights store in Kannur, at Philips Building, Kannur, Kerala 670005. It is open Monday to Saturday, 9:30 AM to 8:30 PM. The Kozhikode store is also opening soon." },
      { q: "Do you work on commercial projects in Kochi, or only homes?", a: "Both. We handle homes in Kochi as well as hotels, restaurants, retail and office fit-outs, with project pricing and phased delivery for builders and architects." },
      { q: "How long does a custom piece take for a Kochi project?", a: "Most custom pieces are designed, made and installed within 3 to 6 weeks of your consultation." },
    ],
  },
  Kozhikode: {
    city: "Kozhikode",
    metaTitle: "Celestial Lights Calicut, Opening Soon",
    metaDescription:
      "Celestial Lights in Kozhikode (Calicut) is opening soon. It is not open for visits yet. Until then, visit the Kannur store, or book a consultation.",
    heroHeadline: "The Kozhikode Lighting Store Is Opening Soon",
    heroLede:
      "The Celestial Lights store and experience centre in Kozhikode (Calicut) is opening soon. It is not open for visits yet, and there is no opening date or street address to share. To see lights in person today, go to the Celestial Lights store in Kannur, or book a consultation.",
    heroImage: "/collections/staircase-cascade.jpg",
    intro:
      "Kozhikode is a historic Malabar port city where old-town character sits right next to new construction, and lighting has to bridge both. While the store gets ready, we still design and make lighting for Kozhikode projects, with the first session at your site or on video. Ready fittings are at Celestial Lights, our sister store, at wholesale best rates.",
    whyUs: [
      "Custom chandeliers made from a photo, render or sketch, in crystal, glass, metal or acrylic",
      "Design services are free*, at your site or over video",
      "We install custom lights and give installation support for everything else",
      "Project pricing and phased delivery for hotels, retail and office fit-outs, as well as homes",
    ],
    faqs: [
      { q: "Is the Kozhikode store open?", a: "Not yet. The Kozhikode store is opening soon, and there is no opening date to share. Until then, the Celestial Lights store in Kannur is open, or you can book a consultation at your site or on video." },
      { q: "Where can I see lights in person now?", a: "At the Celestial Lights store in Kannur, at Philips Building, Kannur, Kerala 670005. It is open Monday to Saturday, 9:30 AM to 8:30 PM." },
      { q: "Do you still serve Kozhikode and the wider Malabar area?", a: "Yes. We still design and make lighting for Kozhikode and surrounding Malabar towns, with the first session at your site or on video. We install custom lights and give installation support for everything else. We deliver pan-India from the Kannur store, and by phone or online order. The Kochi and Kozhikode stores are opening soon." },
      { q: "How long does a custom piece take for a Kozhikode project?", a: "Most custom pieces are designed, made and installed within 3 to 6 weeks of your consultation." },
    ],
  },
};
