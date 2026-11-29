// src/utils/appleType.js
// Apple-style system type used by the video watch pages and city intro.
export const APPLE_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif';

// App.css forces Poppins on every element with !important. Spread this into a
// container's sx to switch that container (and everything in it) to the
// system font instead.
export const appleFontScope = {
  "&, & *": { fontFamily: `${APPLE_FONT} !important` },
};
