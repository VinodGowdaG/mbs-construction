
"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";
import CategoryFilter from "./CategoryFilter";

import { featuredProjects } from "@/data/projectData";

export default function FeaturedProjects() {
  const categories = useMemo(
    () => [
      "All",
      ...new Set(featuredProjects.map((p) => p.category)),
    ],
    []
  );

  const [activeCategory, setActiveCategory] =
    useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? featuredProjects
      : featuredProjects.filter(
          (project) =>
            project.category === activeCategory
        );

  const featured = filteredProjects[0];

  return (
    <section
      id="projects"
      className="bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10 text-center md:mb-16"
        >
          <span className="rounded-full bg-[#D62828]/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D62828] md:text-sm">
            Featured Projects
          </span>

          <h2 className="mt-6 text-3xl font-bold text-[#D62828] md:text-4xl lg:text-5xl">
            Engineering Excellence In Every Project
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-[#0B4EA2] md:text-lg md:leading-8">
            Explore our completed warehouses, PEB structures,
            industrial roofing and civil construction projects.
          </p>
        </motion.div>

        {/* CATEGORY FILTER */}
        <CategoryFilter
          categories={categories}
          active={activeCategory}
          onChange={setActiveCategory}
        />

        {/* FEATURED PROJECT */}
        {featured && (
          <FeaturedProject
            {...featured}
            status="Completed"
          />
        )}

        {/* PROJECT CARDS */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 md:mt-12">

          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              image={project.image}
              slug={project.slug}
            />
          ))}

        </div>

        {/* VIEW ALL PROJECTS */}
        <div className="mt-12 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 rounded-full bg-[#D62828] px-8 py-4 font-semibold text-white transition hover:bg-red-700"
          >
            View All Projects
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
