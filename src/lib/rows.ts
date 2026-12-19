// Shared row styling for the home page lists, taken from the mockups.
// Mobile (< md): flat rows separated by hairlines, tinted while pressed.
// Desktop (>= md): borderless rounded rows with a tonal hover wash.

/** On the <li>: hairline between rows on mobile, none after the last or on desktop. */
export const rowItem =
  "border-b border-outline-variant/40 last:border-b-0 md:border-b-0";

/** On the row surface (the <li> itself, or the <a> inside it). */
export const rowSurface =
  "py-gutter-sm transition-colors duration-120 ease-state-change active:bg-surface-container-low md:rounded-md md:px-gutter-sm md:hover:bg-surface-container-low md:active:bg-transparent";

/** Extra classes for a row that is a link. */
export const rowLink =
  "group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Title text inside a link row: primary color on desktop hover. */
export const rowTitleHover =
  "transition-colors duration-120 md:group-hover:text-primary";
