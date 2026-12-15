
import type { Metadata } from "next";
import Link from "next/link";

import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { siteConfig } from "@/lib/site";

const siteUrl = siteConfig.url;

const video = {
  title: "Industrial Roofing Solutions",

  description:
    "Watch industrial roofing installation, roofing solutions and on-site project work by MBS Constructions in Bengaluru and across Karnataka.",

  page: `${siteUrl}/videos/roofing`,

  thumbnail: `${siteUrl}/images/video-thumbnails/roofing.jpg`,

  content: `${siteUrl}/videos/home-slider/roofing.mp4`,

  uploadDate: "2026-11-11T10:00:00+05:30",
};

export const metadata: Metadata = {
  title: "Industrial Roofing Solutions Video",

  description: video.description,

  alternates: {
    canonical: video.page,
  },

  openGraph: {
    title: `${video.title} | MBS Constructions`,

    description: video.description,

    url: video.page,

    type: "video.other",

    siteName: "MBS Constructions",

    locale: "en_IN",

    images: [
      {
        url: video.thumbnail,
        width: 1280,
        height: 720,
        alt: "MBS Constructions industrial roofing video",
      },
    ],

    videos: [
      {
        url: video.content,
        type: "video/mp4",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: `${video.title} | MBS Constructions`,

    description: video.description,

    images: [video.thumbnail],
  },
};

export default function RoofingVideoPage() {
  const videoSchema = {
    "@context": "https://schema.org",

    "@type": "VideoObject",

    "@id": `${video.page}#video`,

    name: video.title,

    description: video.description,

    uploadDate: video.uploadDate,

    thumbnailUrl: [video.thumbnail],

    contentUrl: video.content,

    url: video.page,

    publisher: {
      "@type": "GeneralContractor",

      "@id": `${siteUrl}/#organization`,

      name: siteConfig.name,

      url: siteUrl,
    },

    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
  };

  return (
    <>
      {/* BREADCRUMB STRUCTURED DATA */}

      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "/",
          },
          {
            name: "Videos",
            url: "/videos",
          },
          {
            name: "Industrial Roofing",
            url: "/videos/roofing",
          },
        ]}
      />

      {/* VIDEO STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <main className="min-h-screen bg-white pt-20 lg:pt-24">

        {/* MAIN VIDEO SECTION */}

        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 md:py-16">

          {/* BREADCRUMB NAVIGATION */}

          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">

            <Link
              href="/"
              className="hover:text-[#D62828]"
            >
              Home
            </Link>

            <span>/</span>

            <Link
              href="/videos"
              className="hover:text-[#D62828]"
            >
              Videos
            </Link>

            <span>/</span>

            <span className="font-medium text-[#0B4EA2]">
              Industrial Roofing
            </span>

          </div>

          {/* PAGE HEADING */}

          <h1 className="mb-4 text-3xl font-bold text-[#0B4EA2] sm:text-4xl md:text-5xl">
            Industrial Roofing Solutions
          </h1>

          <p className="mb-8 max-w-3xl leading-7 text-slate-600">
            Watch industrial roofing installation, roofing
            solutions and on-site project work by MBS
            Constructions in Bengaluru and across Karnataka.
          </p>

          {/* VIDEO PLAYER */}

          <video
            controls
            playsInline
            preload="metadata"
            poster="/images/video-thumbnails/roofing.jpg"
            className="aspect-video w-full rounded-xl bg-black shadow-xl"
            aria-label="MBS Constructions industrial roofing video"
          >
            <source
              src="/videos/home-slider/roofing.mp4"
              type="video/mp4"
            />

            Your browser does not support HTML video.
          </video>

          {/* VIDEO INFORMATION */}

          <div className="mt-10">

            <h2 className="text-2xl font-bold text-[#D62828] md:text-3xl">
              About This Roofing Video
            </h2>

            <p className="mt-4 max-w-4xl leading-8 text-slate-600">
              Explore the industrial roofing capabilities of
              MBS Constructions. We provide roofing solutions
              for warehouses, Pre-Engineered Buildings (PEB),
              industrial sheds, factories and commercial
              buildings across Bengaluru and Karnataka.
            </p>

            <p className="mt-4 max-w-4xl leading-8 text-slate-600">
              Our roofing solutions focus on durability,
              structural performance, quality installation
              and long-term protection for industrial and
              commercial infrastructure.
            </p>

          </div>

          {/* INTERNAL LINKS */}

          <div className="mt-8 flex flex-wrap gap-4">

            <Link
              href="/contact"
              className="rounded-lg bg-[#D62828] px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Enquire About Roofing
            </Link>

            <Link
              href="/services/roofing-solutions"
              className="rounded-lg border border-[#0B4EA2] px-6 py-3 font-semibold text-[#0B4EA2] transition hover:bg-[#0B4EA2] hover:text-white"
            >
              Our Roofing Services
            </Link>

            <Link
              href="/videos/construction"
              className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Watch Construction Video
            </Link>

            <Link
              href="/videos"
              className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              All Videos
            </Link>

          </div>

        </section>

      </main>
    </>
  );
}
