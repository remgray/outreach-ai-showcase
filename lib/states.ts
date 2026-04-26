export type StateMeta = {
  slug: string;
  index: string;
  surface: string;
  label: string;
  blurb: string;
};

export const states: StateMeta[] = [
  {
    slug: "popup-recent",
    index: "01",
    surface: "Popup",
    label: "Recent drafts",
    blurb:
      "Toolbar popup default view: last 4 drafts as cards with target, tone, status. One-click reopens any draft in the drawer to keep iterating.",
  },
  {
    slug: "on-linkedin",
    index: "02",
    surface: "Content script",
    label: "Floating button on LinkedIn",
    blurb:
      "A subtle button is injected next to LinkedIn's native Message action on every profile. Same primary-color treatment as the host site, never garish.",
  },
  {
    slug: "drawer-generating",
    index: "03",
    surface: "Drawer",
    label: "Generating draft",
    blurb:
      "Click the floating button and a drawer slides in with the prospect's profile context already extracted. Pick tone + goal, hit Generate, watch Claude stream.",
  },
  {
    slug: "drawer-result",
    index: "04",
    surface: "Drawer",
    label: "Draft ready",
    blurb:
      "Generated message lands in an editable area. Regenerate with a different tone, copy, or insert straight into LinkedIn's message composer with one click.",
  },
  {
    slug: "templates-library",
    index: "05",
    surface: "Popup",
    label: "Templates library",
    blurb:
      "Save winning openers and replies as reusable templates. Filter by tone, pin favourites, edit inline. Chrome.storage.sync keeps them across devices.",
  },
];

export function getState(slug: string): StateMeta | undefined {
  return states.find((s) => s.slug === slug);
}
