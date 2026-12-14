
import type { Metadata } from "next";

import ContactBreadcrumb from "@/components/contact/ContactBreadcrumb";
import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import OfficeLocation from "@/components/contact/OfficeLocation";
import BusinessHours from "@/components/contact/BusinessHours";
import ContactFAQ from "@/components/contact/ContactFAQ";
import ContactCTA from "@/components/contact/ContactCTA";

// Contact Page SEO Metadata
export const metadata: Metadata = {
  title: "Contact Us | Get a Construction Quote in Bengaluru",

  description:
    "Contact MBS Constructions for PEB buildings, warehouse construction, industrial sheds, civil construction, steel fabrication, roofing solutions and turnkey projects across Bengaluru and Karnataka. Request a construction quote today.",

  alternates: {
    canonical: "https://mbsconstructions.com/contact",
  },

  openGraph: {
    title: "Contact Us | MBS Constructions",

    description:
      "Connect with MBS Constructions for professional industrial, commercial, PEB, warehouse and turnkey construction solutions across Karnataka.",

    url: "https://mbsconstructions.com/contact",

    siteName: "MBS Constructions",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Contact MBS Constructions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Contact Us | MBS Constructions",

    description:
      "Get in touch with MBS Constructions for your PEB, warehouse, industrial and turnkey construction requirements.",

    images: ["/images/og-image.jpg"],
  },
};

export default function ContactPage() {
  return (
    <main className="bg-white pt-20 lg:pt-28">

      <ContactBreadcrumb />

      <ContactHero />

      <ContactInfo />

      <ContactForm />

      <OfficeLocation />

      <BusinessHours />

      <ContactFAQ />

      <ContactCTA />

    </main>
  );
}
