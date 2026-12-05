/*
Program name : skills.js
Description  : Skill group headings and tool chips for the About section.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
*/

/* Four tool categories shown above the grouped skill chips. */
export const SKILL_GROUPS = [
  { slug: 'build-daily', label: 'Build daily' },
  { slug: 'search', label: 'Search' },
  { slug: 'this-site', label: 'This site' },
  { slug: 'still-learning', label: 'Still learning' },
];

/* Individual tools mapped to one of the four skill groups. */
export const skills = [
  { slug: 'wordpress', label: 'WordPress', group: 'build-daily' },
  { slug: 'elementor', label: 'Elementor', group: 'build-daily' },
  { slug: 'acf', label: 'ACF', group: 'build-daily' },
  { slug: 'jetengine', label: 'JetEngine', group: 'build-daily' },
  { slug: 'html', label: 'HTML', group: 'build-daily' },
  { slug: 'css', label: 'CSS', group: 'build-daily' },
  { slug: 'wix', label: 'Wix', group: 'build-daily' },
  { slug: 'on-page-seo', label: 'On-page SEO', group: 'search' },
  { slug: 'technical-seo', label: 'Technical SEO', group: 'search' },
  { slug: 'json-ld-schema', label: 'JSON-LD schema', group: 'search' },
  { slug: 'redirects', label: 'Redirects', group: 'search' },
  { slug: 'google-search-console', label: 'Google Search Console', group: 'search' },
  { slug: 'google-analytics-4', label: 'Google Analytics 4', group: 'search' },
  { slug: 'pagespeed-insights', label: 'PageSpeed Insights', group: 'search' },
  { slug: 'astro', label: 'Astro', group: 'this-site' },
  { slug: 'react', label: 'React', group: 'this-site' },
  { slug: 'tailwind-css', label: 'Tailwind CSS', group: 'this-site' },
  { slug: 'git', label: 'Git', group: 'this-site' },
  { slug: 'python', label: 'Python', group: 'still-learning' },
  { slug: 'java', label: 'Java', group: 'still-learning' },
  { slug: 'sql', label: 'SQL', group: 'still-learning' },
];
