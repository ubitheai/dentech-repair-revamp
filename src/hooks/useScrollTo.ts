/**
 * Smooth scroll to a section by id, accounting for the fixed header height.
 * Used on the Home page where sections are rendered inline.
 */
export function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;

  const headerEl = document.querySelector("header");
  const headerHeight = headerEl?.offsetHeight || 64;

  const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - 16; // 16px extra breathing room

  window.scrollTo({
    top,
    behavior: "smooth",
  });
}
