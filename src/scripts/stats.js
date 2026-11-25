/*
Program name : stats.js
Description  : Counts each stat up once, when it comes into view.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
*/

/* Animates numbers up from 0 when they scroll into view, respecting reduced-motion preferences. */
export function initStats(
  doc = typeof document !== 'undefined' ? document : undefined,
  win = typeof window !== 'undefined' ? window : undefined
) {
  if (!doc || !win) {
    return;
  }

  // Find all statistic elements configured with target numbers.
  const nums = doc.querySelectorAll('.stat-num[data-count-to]');
  if (!nums.length || !win.IntersectionObserver) {
    return;
  }
  if (win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  /* Writes the final numbers at once. Used before printing so a page never prints a half-counted figure. */
  function finish() {
    for (let i = 0; i < nums.length; i++) {
      nums[i].textContent = nums[i].getAttribute('data-count-to') || '';
    }
  }

  /* Counts a figure up from 0 to its data-count-to value over 1.5 seconds with an ease-out curve. */
  function countUp(el) {
    const target = parseInt(el.getAttribute('data-count-to') || '0', 10);
    let start = null;

    /* Advances the animation counter using an ease-out cubic curve. */
    function step(now) {
      if (start === null) {
        start = now;
      }
      /* Progress runs from 0 to 1 over 1500 ms. */
      const p = Math.min(1, (now - start) / 1500);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) {
        win.requestAnimationFrame(step);
      }
    }

    win.requestAnimationFrame(step);
  }

  // Observe each stat element to trigger animation on reaching 50% visibility.
  const io = new win.IntersectionObserver((entries) => {
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      if (!entry.isIntersecting) {
        continue;
      }
      io.unobserve(entry.target);
      countUp(entry.target);
    }
  }, { threshold: 0.5 });

  // Reset initial text display to 0 and register with observer.
  for (let i = 0; i < nums.length; i++) {
    nums[i].textContent = '0';
    io.observe(nums[i]);
  }

  // Ensure full numbers are visible immediately when printing.
  win.addEventListener('beforeprint', finish);
}
