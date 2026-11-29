// src/utils/renderWithLinks.jsx
// Used by PageIntro (city and brand pages).
import { Link as RouterLink } from "react-router-dom";
import { Box } from "@mui/material";

export const linkSx = {
  color: "#4db8f0",
  fontWeight: 600,
  textDecoration: "underline",
  textDecorationColor: "rgba(77,184,240,0.4)",
  textUnderlineOffset: "3px",
  "&:hover": { color: "#fff", textDecorationColor: "#fff" },
};

// Turns "text [anchor](/path) more text" into text + link nodes.
// Internal paths (/path) render as <RouterLink>; absolute http(s) URLs render
// as external <a> tags that open in a new tab.
export function renderWithLinks(text, sx = linkSx) {
  const parts = [];
  const re = /\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)\s]*)\)/g;
  let last = 0;
  let match;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href] = match;
    parts.push(
      href.startsWith("/") ? (
        <Box component={RouterLink} key={match.index} to={href} sx={sx}>
          {label}
        </Box>
      ) : (
        <Box
          component="a"
          key={match.index}
          href={href}
          target="_blank"
          rel="noopener"
          sx={sx}
        >
          {label}
        </Box>
      )
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

