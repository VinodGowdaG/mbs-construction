
import type { Metadata } from "next";

import Hero from "@/components/home/hero/Hero";
import ProjectSlider from "@/components/home/hero/ProjectSlider";
import MediaHeroSlider from "@/components/home/hero/MediaHeroSlider";

import About from "@/components/home/about/About";
import MissionVision from "@/components/home/about/MissionVision";
import Services from "@/components/home/services/Services";
import WhyChooseUs from "@/components/home/whyChoose/WhyChoose";
import Process from "@/components/home/process/Process";
import Industries from "@/components/home/industries/Industries";
import Testimonials from "@/components/home/testimonials/Testimonials";
import CTA from "@/components/home/cta/CTA";

// Homepage SEO Metadata
export const metadata: Metadata = {
  title: {
    absolute:
      "MBS Constructions | PEB & Industrial Construction in Bengaluru",
  },

  description:
    "MBS Constructions provides pre-engineered buildings (PEB), warehouse construction, industrial sheds, civil construction, steel fabrication, roofing solutions and turnkey construction services in Bengaluru and across Karnataka.",

  alternates: {
    canonical: "https://mbsconstructions.com/",
  },

  openGraph: {
    title:
      "MBS Constructions | PEB & Industrial Construction in Bengaluru",

    description:
      "Explore professional PEB, warehouse, industrial shed, civil construction, steel fabrication and roofing solutions across Bengaluru and Karnataka.",

    url: "https://mbsconstructions.com/",
    siteName: "MBS Constructions",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MBS Constructions - PEB and Industrial Construction",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "MBS Constructions | PEB & Industrial Construction in Bengaluru",

    description:
      "Professional PEB, warehouse, industrial shed, civil construction and roofing solutions across Karnataka.",

    images: ["/images/og-image.jpg"],
  },
};

export default function Home() {
  return (
    <>
      {/* MAIN HERO */}
      <Hero />

      {/* FEATURED PROJECTS - AUTOMATIC SLIDER */}
      <ProjectSlider />

      {/* RESPONSIVE IMAGE & VIDEO SLIDER */}
      <MediaHeroSlider />

      {/* ABOUT COMPANY */}
      <About />

      {/* MISSION & VISION */}
      <MissionVision />

      {/* OUR SERVICES */}
      <Services />

      {/* WHY CHOOSE MBS CONSTRUCTIONS */}
      <WhyChooseUs />

      {/* OUR WORK PROCESS */}
      <Process />

      {/* INDUSTRIES WE SERVE */}
      <Industries />

      {/* CLIENT TESTIMONONIALS */}
      <Testimonials />

      {/* CONTACT & CALL TO ACTION */}
      <CTA />
    </>
  );
}
