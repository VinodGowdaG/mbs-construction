
"use client";

import { Search, X } from "lucide-react";

interface Props {
  categories: string[];
  activeCategory: string;
  search: string;
  total: number;
  onCategoryChange: (category: string) => void;
  onSearchChange: (value: string) => void;
}

export default function ProjectsFilter({
  categories,
  activeCategory,
  search,
  total,
  onCategoryChange,
  onSearchChange,
}: Props) {
  return (
    <section className="bg-white pb-8 pt-4">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* SEARCH AND COUNT */}
        <div className="
          mb-6 flex flex-col gap-4
          sm:flex-row sm:items-center
          sm:justify-between
        ">

          {/* SEARCH BAR */}
          <div className="relative w-full sm:max-w-sm">

            <Search
              size={18}
              className="
                absolute left-4 top-1/2
                -translate-y-1/2 text-slate-400
              "
            />

            <input
              type="search"
              aria-label="Search projects"
              placeholder="Search projects..."
              value={search}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              className="
                w-full rounded-full
                border border-slate-200
                bg-slate-50 py-3 pl-11 pr-12
                text-sm text-slate-800
                outline-none transition
                focus:border-[#0B4EA2]
                focus:bg-white
                focus:ring-2 focus:ring-[#0B4EA2]/10
                [&::-webkit-search-cancel-button]:hidden
              "
            />

            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchChange("")}
                className="
                  absolute right-4 top-1/2
                  -translate-y-1/2
                  text-slate-400 hover:text-red-600
                "
              >
                <X size={18} />
              </button>
            )}

          </div>

          {/* PROJECT COUNT */}
          <p
            aria-live="polite"
            className="text-sm font-medium text-slate-500"
          >
            Showing{" "}
            <span className="font-bold text-[#D62828]">
              {total}
            </span>{" "}
            {total === 1 ? "project" : "projects"}
          </p>

        </div>

        {/* CATEGORY FILTERS */}
        <div className="
          flex flex-wrap items-center gap-2
          border-b border-slate-200 pb-6
        ">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => onCategoryChange(category)}
              className={`
                rounded-full px-5 py-2.5
                text-sm font-semibold
                transition-all duration-300
                ${
                  activeCategory === category
                    ? "bg-[#D62828] text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-[#0B4EA2] hover:text-white"
                }
              `}
            >
              {category}
            </button>
          ))}

        </div>

      </div>
    </section>
  );
}
