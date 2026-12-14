
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/data/servicesData";

import ServiceHero from "@/components/services/ServiceHero";
import ServiceOverview from "@/components/services/ServiceOverview";
import ServiceBenefits from "@/components/services/ServiceBenefits";
import ServiceApplications from "@/components/services/ServiceApplications";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceHowItWorks from "@/components/services/ServiceHowItWorks";
import ServiceFeatures from "@/components/services/ServiceFeatures";
import ServiceIndustries from "@/components/services/ServiceIndustries";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceComparison from "@/components/services/ServiceComparison";
import RelatedServices from "@/components/services/RelatedServices";
import ServiceBreadcrumb from "@/components/services/ServiceBreadcrumb";
import ServiceQuickNav from "@/components/services/ServiceQuickNav";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import ServiceProjects from "@/components/services/ServiceProjects";
import ServiceSchema from "@/components/seo/ServiceSchema";

const BASE_URL = "https://mbsconstructions.com";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

// Dynamic SEO Metadata
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return {
      title: "Service Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl = `${BASE_URL}/services/${service.slug}`;

  return {
    title: service.metaTitle,

    description: service.metaDescription,

    keywords: service.keywords,

    // Page-specific canonical URL
    alternates: {
      canonical: canonicalUrl,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,

      url: canonicalUrl,

      siteName: "MBS Constructions",
      locale: "en_IN",
      type: "website",

      images: [
        {
          url: service.heroImage,
          alt: `${service.title} - MBS Constructions`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.heroImage],
    },
  };
}

// Dynamic Service Page
export default async function ServicePage({
  params,
}: Props) {
  const { slug } = await params;

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    notFound();
  }

  const canonicalUrl = `${BASE_URL}/services/${service.slug}`;

  return (
    <>
      {/* Service Structured Data */}
      <ServiceSchema
        name={service.title}
        description={
          service.shortDescription ??
          service.metaDescription
        }
        url={canonicalUrl}
      />

      <main className="bg-white">

        <ServiceBreadcrumb title={service.title} />

        <ServiceHero service={service} />

        <ServiceQuickNav />

        <ServiceOverview service={service} />

        <ServiceHowItWorks
          steps={service.howItWorks}
        />

        <ServiceFeatures
          features={service.features}
        />

        <ServiceBenefits
          benefits={service.benefits}
        />

        <ServiceApplications
          applications={service.applications}
        />

        <ServiceIndustries
          industries={service.industries}
        />

        <ServiceProjects
          serviceSlug={service.slug}
        />

        <WhyChooseUs />

        <ServiceComparison
          comparison={service.comparison}
        />

        <ServiceFAQ
          faqs={service.faqs ?? []}
        />

        <RelatedServices
          currentSlug={service.slug}
          relatedServices={
            service.relatedServices ?? []
          }
        />

        <ServiceCTA />

      </main>
    </>
  );
}
