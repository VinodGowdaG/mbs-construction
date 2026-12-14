
import type { Metadata } from "next";

import ServicesHero from "@/components/services/ServicesHero";
import ServicesGrid from "@/components/services/ServicesGrid";
import ProjectCTA from "@/components/projects/ProjectCTA";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "PEB, Warehouse & Industrial Construction Services",

  description:
    "MBS Constructions provides PEB construction, warehouse construction, industrial sheds, civil construction, steel fabrication, roofing solutions and turnkey construction services in Bengaluru and across Karnataka.",

  alternates: {
    canonical: "https://mbsconstructions.com/services",
  },

  openGraph: {
    title:
      "PEB, Warehouse & Industrial Construction Services | MBS Constructions",

    description:
      "Explore professional PEB buildings, warehouse construction, industrial sheds, civil construction, steel fabrication, roofing and turnkey project solutions across Karnataka.",

    url: "https://mbsconstructions.com/services",

    siteName: "MBS Constructions",

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MBS Constructions Industrial Construction Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Industrial Construction Services | MBS Constructions",

    description:
      "PEB, warehouse, industrial shed, civil construction, steel fabrication and roofing solutions in Bengaluru and Karnataka.",

    images: ["/images/og-image.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "/",
          },
          {
            name: "Services",
            url: "/services",
          },
        ]}
      />

      <main className="bg-white pt-24 lg:pt-28">
        <ServicesHero />

        <ServicesGrid />

        <ProjectCTA />
      </main>
    </>
  );
}
