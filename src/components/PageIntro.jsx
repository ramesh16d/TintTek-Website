// src/components/PageIntro.jsx
// First content section under the hero on /locations/:city and /brands/:brand.
//
// Apple-style editorial layout for the page's long-form SEO copy:
//   eyebrow + centered headline → wide photo band → large lead paragraph →
//   remaining paragraphs in balanced columns → service tiles.
// All copy stays in the prerendered HTML (no scroll-triggered reveal) so
// crawlers read the full text.
import PropTypes from "prop-types";
import { Link as RouterLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { renderWithLinks } from "../utils/renderWithLinks";
import { appleFontScope } from "../utils/appleType";

const C = {
  text: "#f5f5f7",
  muted: "#a1a1a6",
  eyebrow: "#4db8f0",
  link: "#2997ff",
  tile: "rgba(255,255,255,0.045)",
  tileHover: "rgba(255,255,255,0.075)",
  hairline: "rgba(255,255,255,0.1)",
};
const EASE = "cubic-bezier(.25,.1,.25,1)";

// Inline links inside paragraphs: Apple blue, underline only on hover.
const inlineLinkSx = {
  color: C.link,
  fontWeight: "inherit",
  textDecoration: "none",
  "&:hover": { textDecoration: "underline", textUnderlineOffset: "3px" },
  "&:focus-visible": { outline: `2px solid ${C.link}`, outlineOffset: 2, borderRadius: "3px" },
};

export default function PageIntro({ content, image, tilesTitle }) {
  if (!content) return null;
  const [lead, ...rest] = content.paragraphs;

  return (
    <Box
      component="section"
      id="seo-content"
      aria-labelledby="city-seo-heading"
      sx={{ ...appleFontScope, color: C.text, py: { xs: 6, md: 12 } }}
    >
      {/* ---------- Headline ---------- */}
      <Box sx={{ textAlign: "center", maxWidth: 940, mx: "auto", px: { xs: 1, md: 2 } }}>
        <Typography
          component="p"
          sx={{
            color: C.eyebrow,
            fontSize: { xs: "0.95rem", md: "1.1rem" },
            fontWeight: 600,
            letterSpacing: "-0.005em",
            mb: { xs: 1.5, md: 2 },
          }}
        >
          {content.eyebrow}
        </Typography>
        <Typography
          id="city-seo-heading"
          component="h2"
          sx={{
            fontWeight: 600,
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3.5rem" },
            lineHeight: { xs: 1.1, md: 1.07 },
            letterSpacing: "-0.02em",
            textWrap: "balance",
          }}
        >
          {content.heading}
        </Typography>
      </Box>

      {/* ---------- Photo band ---------- */}
      {image && (
        <Box component="figure" sx={{ m: 0, mt: { xs: 5, md: 8 } }}>
          <Box
            sx={{
              position: "relative",
              aspectRatio: { xs: "4 / 3", md: "21 / 9" },
              borderRadius: { xs: "20px", md: "30px" },
              overflow: "hidden",
              backgroundColor: "#1d1d1f",
            }}
          >
            <Box
              component="img"
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 35%",
              }}
            />
          </Box>
          {image.caption && (
            <Box
              component="figcaption"
              sx={{
                mt: 1.75,
                px: 0.5,
                color: C.muted,
                fontSize: "0.85rem",
                fontWeight: 500,
                textAlign: { xs: "left", md: "center" },
              }}
            >
              {image.caption}
            </Box>
          )}
        </Box>
      )}

      {/* ---------- Story ---------- */}
      <Box sx={{ maxWidth: 980, mx: "auto", px: { xs: 1, md: 4 }, mt: { xs: 6, md: 10 } }}>
        <Typography
          component="p"
          sx={{
            color: C.text,
            fontSize: { xs: "1.3rem", md: "1.75rem" },
            fontWeight: 600,
            lineHeight: { xs: 1.4, md: 1.36 },
            letterSpacing: "-0.012em",
          }}
        >
          {renderWithLinks(lead, inlineLinkSx)}
        </Typography>

        {rest.length > 0 && (
          // CSS columns so any number of paragraphs (2 on city pages, 4–5 on
          // brand pages) balances across two columns.
          <Box
            sx={{
              columnCount: { xs: 1, md: rest.length > 1 ? 2 : 1 },
              columnGap: { md: 8 },
              "& > p": { breakInside: "avoid", mb: { xs: 3, md: 3 } },
              "& > p:last-of-type": { mb: 0 },
              mt: { xs: 4, md: 6 },
              pt: { xs: 4, md: 6 },
              borderTop: `1px solid ${C.hairline}`,
            }}
          >
            {rest.map((p) => (
              <Typography
                key={p.slice(0, 40)}
                component="p"
                sx={{
                  color: C.muted,
                  fontSize: { xs: "1.05rem", md: "1.125rem" },
                  fontWeight: 500,
                  lineHeight: 1.6,
                  letterSpacing: "-0.003em",
                }}
              >
                {renderWithLinks(p, inlineLinkSx)}
              </Typography>
            ))}
          </Box>
        )}
      </Box>

      {/* ---------- Service tiles ---------- */}
      <Box sx={{ mt: { xs: 8, md: 12 } }}>
        <Typography
          component="h3"
          sx={{
            fontWeight: 600,
            fontSize: { xs: "1.6rem", md: "2.25rem" },
            letterSpacing: "-0.015em",
            mb: { xs: 3, md: 4 },
            px: { xs: 0.5, md: 0 },
          }}
        >
          {tilesTitle}
        </Typography>

        <Box
          component="ul"
          sx={{
            listStyle: "none",
            m: 0,
            p: 0,
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 2, md: 2.5 },
          }}
        >
          {content.highlights.map((h) => (
            // 2 or 4 tiles → two per row; otherwise three per row, and a
            // short last row stretches to fill the width.
            <Box
              component="li"
              key={h.title}
              sx={{
                flex: {
                  xs: "1 1 100%",
                  md: [2, 4].includes(content.highlights.length)
                    ? "1 1 calc(50% - 10px)"
                    : "1 1 calc(33.333% - 14px)",
                },
              }}
            >
              <Box
                component={RouterLink}
                to={h.to}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  p: { xs: 3.5, md: 4.5 },
                  minHeight: { md: 240 },
                  borderRadius: "28px",
                  backgroundColor: C.tile,
                  border: `1px solid ${C.hairline}`,
                  color: C.text,
                  textDecoration: "none",
                  transition: `background-color .4s ${EASE}, transform .4s ${EASE}`,
                  "& .ci-arrow": {
                    transition: `transform .3s ${EASE}`,
                  },
                  "&:hover": { backgroundColor: C.tileHover, transform: { md: "translateY(-4px)" } },
                  "&:hover .ci-arrow": { transform: "translateX(3px)" },
                  "&:focus-visible": { outline: `2px solid ${C.link}`, outlineOffset: 3 },
                }}
              >
                <Typography
                  component="h4"
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "1.35rem", md: "1.6rem" },
                    lineHeight: 1.15,
                    letterSpacing: "-0.015em",
                    mb: 1.5,
                  }}
                >
                  {h.title}
                </Typography>
                <Typography
                  sx={{
                    color: C.muted,
                    fontSize: "1.0625rem",
                    fontWeight: 500,
                    lineHeight: 1.5,
                    flexGrow: 1,
                    mb: 3,
                  }}
                >
                  {h.body}
                </Typography>
                <Box
                  component="span"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.25,
                    color: C.link,
                    fontSize: "1.0625rem",
                    fontWeight: 500,
                  }}
                >
                  {h.linkLabel}
                  <ChevronRightRoundedIcon className="ci-arrow" sx={{ fontSize: 22 }} aria-hidden="true" />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

PageIntro.propTypes = {
  tilesTitle: PropTypes.string.isRequired,
  content: PropTypes.shape({
    eyebrow: PropTypes.string.isRequired,
    heading: PropTypes.string.isRequired,
    paragraphs: PropTypes.arrayOf(PropTypes.string).isRequired,
    highlights: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string.isRequired,
        body: PropTypes.string.isRequired,
        to: PropTypes.string.isRequired,
        linkLabel: PropTypes.string.isRequired,
      })
    ).isRequired,
  }),
  image: PropTypes.shape({
    src: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
    caption: PropTypes.string,
  }),
};
