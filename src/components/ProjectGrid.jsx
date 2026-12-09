/*
Program name : ProjectGrid.jsx
Description  : Interactive category filter, search input and project card grid for Home.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Preserve focus and search sync    EPPE
2026-12-10    Redesign 2: one token block       EPPE
*/

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { homeCopy } from '../data/homeCopy.js';
import { CATEGORIES, projects as defaultProjects } from '../data/projects.js';
import { filterProjects } from '../lib/filterProjects.js';
import ProjectCard from './ProjectCard.jsx';

/* Renders category filters, search box, live count status and project cards. */
export default function ProjectGrid({
  projects = defaultProjects,
  categories = CATEGORIES,
  copy = homeCopy.projects,
}) {
  const defaultCategory = categories[0]?.slug ?? 'all';
  const [activeCategory, setActiveCategory] = useState(defaultCategory);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef(null);
  const filterLabelId = useId();

  /* Preserves any text typed into the search input before hydration finished. */
  useEffect(() => {
    if (searchInputRef.current?.value) {
      setQuery(searchInputRef.current.value);
    }
  }, []);

  const filteredProjects = useMemo(
    () => filterProjects(projects, { category: activeCategory, query }),
    [projects, activeCategory, query]
  );

  const count = filteredProjects.length;
  const statusText =
    count === 1
      ? copy.countOne
      : copy.countMany.replace('{count}', String(count));

  /* Moves keyboard focus to the project search input when the label button is pressed. */
  function handleFocusSearch() {
    searchInputRef.current?.focus();
  }

  /* Resets category and search query, returning keyboard focus to the search box. */
  function handleShowAll() {
    setActiveCategory(defaultCategory);
    setQuery('');
    searchInputRef.current?.focus();
  }

  return (
    /* Interactive project filter controls, search input, status region and card grid. */
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 mb-7">
        {/* Category filter button group. */}
        <div
          role="group"
          aria-labelledby={filterLabelId}
          className="flex flex-wrap items-center gap-2"
        >
          <span
            id={filterLabelId}
            className="text-ink text-[15px] font-semibold mr-1"
          >
            {copy.filterLabel}
          </span>
          {categories.map((cat) => {
            const pressed = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActiveCategory(cat.slug)}
                className={
                  pressed
                    ? 'inline-flex items-center justify-center min-h-[44px] px-[14px] py-[9px] rounded-control bg-denim text-on-denim border border-denim font-sans text-[15px] font-medium leading-[1.2] cursor-pointer whitespace-normal text-center transition-[background-color,border-color,color] duration-[130ms] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2'
                    : 'inline-flex items-center justify-center min-h-[44px] px-[14px] py-[9px] rounded-control bg-transparent hover:bg-surface text-ink border border-field-border hover:border-ink font-sans text-[15px] font-medium leading-[1.2] cursor-pointer whitespace-normal text-center transition-[background-color,border-color,color] duration-[130ms] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2'
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search focus button paired with the controlled search input. */}
        <div className="flex flex-col gap-[6px] flex-[1_1_240px] max-w-[320px] max-[560px]:basis-full max-[560px]:max-w-none min-w-0">
          <button
            type="button"
            onClick={handleFocusSearch}
            className="self-start inline-flex items-center min-h-[44px] p-0 bg-transparent border-0 text-left text-ink hover:text-denim text-[15px] font-semibold cursor-pointer transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
          >
            {copy.searchLabel}
          </button>
          <input
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={copy.searchLabel}
            placeholder={copy.searchPlaceholder}
            className="w-full max-w-full min-w-0 min-h-[44px] px-[14px] py-[10px] border border-field-border rounded-control bg-surface text-ink placeholder:text-muted placeholder:opacity-100 font-sans text-[16px] leading-[1.4] focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2"
          />
        </div>
      </div>

      {/* Live count announcement for screen readers and sighted visitors. */}
      <p role="status" className="text-muted text-[15px] mb-5 max-w-[64ch]">
        {statusText}
      </p>

      {/* Filtered project cards or empty-results reset prompt. */}
      {count > 0 ? (
        <div className="grid grid-cols-3 max-[960px]:grid-cols-2 max-[560px]:grid-cols-1 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} {...project} copy={copy} />
          ))}
        </div>
      ) : (
        <div className="mt-4 px-5 py-[18px] bg-surface border border-line rounded-card text-ink flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[64ch]">{copy.empty}</p>
          <button
            type="button"
            onClick={handleShowAll}
            className="inline-flex items-center justify-center min-h-[44px] px-[14px] py-[9px] rounded-control bg-transparent hover:bg-page text-ink border border-field-border hover:border-ink font-sans text-[15px] font-medium leading-[1.2] cursor-pointer whitespace-nowrap transition-[background-color,border-color] duration-[130ms] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2"
          >
            {copy.showAll}
          </button>
        </div>
      )}
    </div>
  );
}
