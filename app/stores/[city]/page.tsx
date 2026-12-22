import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreCityPage } from "@/components/sections/StoreCityPage";
import { storeCities, type StoreCity } from "@/lib/storeCities";

// Kochi and Kozhikode only. Kannur has its own page at app/stores/kannur.
// Next.js App Router production builds let generateStaticParams overwrite a
// static sibling with the same path, so listing kannur here made /stores/kannur
// flip between the dedicated page and this template.
const slugToCity: Record<string, StoreCity> = {
  kochi: "Kochi",
  kozhikode: "Kozhikode",
};

export function generateStaticParams() {
  return Object.keys(slugToCity).map((city) => ({ city }));
}

// Any slug outside the map 404s rather than rendering an empty shell. That stops
// /stores/anything becoming an accidental soft-404 that Google indexes.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const city = slugToCity[slug];
  if (!city) return {};
  const copy = storeCities[city];
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: { canonical: `/stores/${slug}` },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;
  const city = slugToCity[slug];
  if (!city) notFound();
  return <StoreCityPage city={city} />;
}
