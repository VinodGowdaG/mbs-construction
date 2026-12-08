
"use client";

import { useMemo, useState } from "react";

import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsFilter from "@/components/projects/ProjectsFilter";
import ProjectsGrid from "@/components/projects/ProjectsGrid";

import { featuredProjects } from "@/data/projectData";

export default function ProjectsPage() {
  const categories = useMemo(
    () => [
      "All",
      ...new Set(
        featuredProjects.map((project) => project.category)
      ),
    ],
    []
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProjects = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return featuredProjects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" ||
        project.category === activeCategory;

      const matchesSearch =
        project.title.toLowerCase().includes(keyword) ||
        project.location.toLowerCase().includes(keyword) ||
        project.category.toLowerCase().includes(keyword) ||
        project.description.toLowerCase().includes(keyword);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className="min-h-screen bg-white pt-24 lg:pt-28">

      {/* SIMPLE PAGE HEADING */}
      <ProjectsHero />

      {/* SEARCH AND CATEGORY FILTERS */}
      <ProjectsFilter
        categories={categories}
        activeCategory={activeCategory}
        search={search}
        total={filteredProjects.length}
        onCategoryChange={setActiveCategory}
        onSearchChange={setSearch}
      />

      {/* ALL PROJECTS */}
      <ProjectsGrid projects={filteredProjects} />

    </main>
  );
}
