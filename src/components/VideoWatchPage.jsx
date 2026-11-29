// src/components/VideoWatchPage.jsx
// /videos/:slug — a dedicated watch page for one video.
//
// Google only indexes a video when it is the main content of its page
// ("Video isn't on a watch page" in Search Console). So the player sits at the
// top: a real <video> with controls, at full size on page load (the play
// button overlay is decoration over it, not a click-to-load facade), followed
// by the title, description, and VideoObject schema.
//
// Visual language: Apple-style product page. Black canvas, system type,
// generous whitespace, a cinematic player "stage", a large lead paragraph,
// a facts row, a snap-scrolling "Keep watching" shelf, and a quiet CTA.
import { useRef, useState } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import SEO from "./SEO";
import CallToAction from "./SubCTA";
import QuickLinks from "./SubQuickLinks";
import Footer from "./key-components/Footer";
import VideoCard from "./VideoCard";
import { APPLE_FONT, appleFontScope } from "../utils/appleType";
import {
  videos,
  videosBySlug,
  formatDuration,
  VIDEO_SITE as SITE,
} from "../data/videoData";


const C = {
  surface: "#161617",
  text: "#f5f5f7",
  muted: "#86868b",
  hairline: "rgba(255,255,255,0.12)",
  link: "#2997ff",
  button: "#0071e3",
};

// Same page background as the brand, city, and thank-you pages. The site has
// no global background (the body is MUI's default white); each page paints
// this gradient on its own wrapper.
const siteBackground = {
  background: `
    radial-gradient(circle at top left, rgba(39,148,210,0.15), transparent 50%),
    radial-gradient(circle at bottom right, rgba(77,184,240,0.15), transparent 50%),
    linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 100%)
  `,
};

const EASE = "cubic-bezier(.25,.1,.25,1)";
const rise = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: none; }
`;
// CSS-only entrance so the prerendered HTML is complete for crawlers.
const enter = (delay = 0) => ({
  animation: `${rise} .9s ${EASE} ${delay}s both`,
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
});

const font = { fontFamily: APPLE_FONT };

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Chicago",
  });


const textLink = {
  ...font,
  color: C.link,
  textDecoration: "none",
  fontSize: "1.0625rem",
  "&:hover": { textDecoration: "underline" },
};

function NotFoundVideo() {
  return (
    <Box
      sx={{
        ...siteBackground,
        minHeight: "100vh",
        color: C.text,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <SEO
        title="Video Not Found | Tint Tek Plus"
        description="This video page does not exist."
        robots="noindex, nofollow"
        canonical={false}
      />
      <Typography sx={{ ...font, fontSize: "1.5rem" }}>
        Video not found.{" "}
        <Box component={RouterLink} to="/videos" sx={textLink}>
          See all videos ›
        </Box>
      </Typography>
    </Box>
  );
}

export default function VideoWatchPage() {
  const { slug } = useParams();
  const video = videosBySlug[slug];
  const videoRef = useRef(null);
  const shelfRef = useRef(null);
  const [started, setStarted] = useState(false);

  if (!video) return <NotFoundVideo />;

  const canonical = `${SITE}/videos/${video.slug}`;
  const thumbnailUrl = `${SITE}${video.poster}`;
  const contentUrl = `${SITE}${video.file}`;
  const portrait = video.orientation === "portrait";
  // Next videos first, wrapping around, so every page links onward.
  const idx = videos.findIndex((v) => v.slug === video.slug);
  const others = [...videos.slice(idx + 1), ...videos.slice(0, idx)];
  const [lead, ...body] = video.paragraphs;

  const videoLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${canonical}#video`,
    name: video.title,
    description: video.paragraphs.join(" "),
    thumbnailUrl: [thumbnailUrl],
    uploadDate: video.uploadDate,
    duration: video.duration,
    contentUrl,
    embedUrl: canonical,
    inLanguage: "en-US",
    isFamilyFriendly: true,
    publisher: {
      "@type": "Organization",
      "@id": `${SITE}/#business`,
      name: "Tint Tek Plus",
      url: SITE,
      logo: { "@type": "ImageObject", url: `${SITE}/logo.webp` },
    },
  };

  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: video.metaTitle,
    description: video.metaDescription,
    inLanguage: "en-US",
    primaryImageOfPage: thumbnailUrl,
    mainEntity: { "@id": `${canonical}#video` },
    isPartOf: { "@type": "WebSite", name: "Tint Tek Plus", url: SITE },
  };

  const breadcrumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      {
        "@type": "ListItem",
        position: 2,
        name: "Videos",
        item: `${SITE}/videos`,
      },
      { "@type": "ListItem", position: 3, name: video.title, item: canonical },
    ],
  };

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    setStarted(true);
    v.play().catch(() => setStarted(false));
  };

  const scrollShelf = (dir) => {
    const el = shelfRef.current;
    if (el)
      el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const facts = [
    { label: "Running time", value: formatDuration(video.duration) },
    { label: "Filmed", value: formatDate(video.uploadDate) },
    { label: "Location", value: "Garland, Texas" },
    video.related.to.startsWith("/services/")
      ? {
          label: "Service",
          // The heading already says "Service", so drop it from the label.
          value: video.related.label.replace(/\s+services?$/i, ""),
          to: video.related.to,
        }
      : { label: "Explore", value: video.related.label, to: video.related.to },
  ];

  return (
    <>
      <SEO
        title={video.metaTitle}
        description={video.metaDescription}
        keywords={video.keywords}
        canonical={canonical}
        image={thumbnailUrl}
        type="video.other"
        jsonLd={[videoLd, webPageLd, breadcrumbsLd]}
      />

      <Box sx={{ ...siteBackground, color: C.text, minHeight: "100vh" }}>
        <Box sx={{ ...appleFontScope, overflowX: "clip" }}>
          {/* ---------- Header + player ---------- */}
          <Box
            component="header"
            sx={{
              pt: { xs: 13, md: 17 },
              px: { xs: 2.5, md: 4 },
              textAlign: "center",
            }}
          >
            <Box
              component="nav"
              aria-label="Breadcrumb"
              sx={{ ...enter(0), mb: { xs: 2, md: 2.5 } }}
            >
              {/* Frosted-glass pill, like Apple's in-page back controls. */}
              <Box
                component={RouterLink}
                to="/videos"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.5,
                  height: 36,
                  pl: 1.25,
                  pr: 2,
                  borderRadius: "980px",
                  color: C.text,
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  letterSpacing: "-0.005em",
                  textDecoration: "none",
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  transition: `background-color .3s ${EASE}, border-color .3s ${EASE}`,
                  "& .wp-back-icon": {
                    fontSize: 20,
                    color: C.muted,
                    transition: `transform .3s ${EASE}, color .3s ${EASE}`,
                  },
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.14)",
                    borderColor: "rgba(255,255,255,0.22)",
                  },
                  "&:hover .wp-back-icon": {
                    transform: "translateX(-3px)",
                    color: C.text,
                  },
                  "&:focus-visible": {
                    outline: `2px solid ${C.link}`,
                    outlineOffset: 3,
                  },
                }}
              >
                <ChevronLeftRoundedIcon
                  className="wp-back-icon"
                  aria-hidden="true"
                />
                All videos
              </Box>
            </Box>

            <Typography
              component="h1"
              sx={{
                ...font,
                ...enter(0.05),
                fontWeight: 600,
                fontSize: { xs: "2.25rem", sm: "3rem", md: "4rem" },
                lineHeight: 1.06,
                letterSpacing: "-0.015em",
                maxWidth: 980,
                mx: "auto",
                mb: { xs: 1.5, md: 2 },
              }}
            >
              {video.title}
            </Typography>

            <Typography
              sx={{
                ...font,
                ...enter(0.1),
                color: C.muted,
                fontSize: { xs: "1.05rem", md: "1.3rem" },
                fontWeight: 500,
                letterSpacing: "0.005em",
              }}
            >
              {formatDuration(video.duration)}
              <Box component="span" sx={{ mx: 1.25 }} aria-hidden="true">
                ·
              </Box>
              Tint Tek Plus, Garland
            </Typography>
          </Box>

          {/* Stage: landscape clips fill it; portrait clips sit centered over a
            blurred, dimmed copy of their own poster. */}
          <Box
            sx={{
              ...enter(0.2),
              px: { xs: 2, md: 4 },
              mt: { xs: 4, md: 6 },
              maxWidth: 1240,
              mx: "auto",
            }}
          >
            <Box
              sx={{
                position: "relative",
                aspectRatio: {
                  xs: portrait ? "4 / 5" : "16 / 9",
                  md: "16 / 9",
                },
                borderRadius: { xs: "22px", md: "32px" },
                overflow: "hidden",
                bgcolor: C.surface,
                boxShadow: "0 40px 120px rgba(0,0,0,0.6)",
              }}
            >
              {portrait && (
                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    inset: "-10%",
                    backgroundImage: `url("${video.poster}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    filter: "blur(48px) brightness(0.45) saturate(1.3)",
                    transform: "scale(1.1)",
                  }}
                />
              )}
              <video
                ref={videoRef}
                controls={started}
                playsInline
                preload="metadata"
                poster={video.poster}
                src={video.file}
                width={portrait ? 720 : 1280}
                height={portrait ? 1280 : 720}
                aria-label={video.title}
                onPlay={() => setStarted(true)}
                style={{
                  position: "absolute",
                  inset: 0,
                  margin: "auto",
                  height: "100%",
                  width: portrait ? "auto" : "100%",
                  maxWidth: "100%",
                  aspectRatio: portrait ? "9 / 16" : "16 / 9",
                  objectFit: portrait ? "contain" : "cover",
                  display: "block",
                  backgroundColor: "transparent",
                }}
              >
                <a href={video.file}>Download the video</a>
              </video>

              {!started && (
                <Box
                  component="button"
                  type="button"
                  onClick={play}
                  aria-label={`Play video: ${video.title}`}
                  sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    border: 0,
                    p: 0,
                    cursor: "pointer",
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35) 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    "&:hover .wp-play": {
                      transform: "scale(1.06)",
                      backgroundColor: "rgba(255,255,255,0.28)",
                    },
                    "&:focus-visible .wp-play": {
                      outline: `3px solid ${C.link}`,
                      outlineOffset: 4,
                    },
                  }}
                >
                  <Box
                    className="wp-play"
                    sx={{
                      width: { xs: 72, md: 96 },
                      height: { xs: 72, md: 96 },
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      backgroundColor: "rgba(255,255,255,0.18)",
                      backdropFilter: "blur(24px) saturate(180%)",
                      WebkitBackdropFilter: "blur(24px) saturate(180%)",
                      border: "1px solid rgba(255,255,255,0.25)",
                      transition: `transform .4s ${EASE}, background-color .4s ${EASE}`,
                    }}
                  >
                    <PlayArrowRoundedIcon
                      sx={{ fontSize: { xs: 40, md: 54 }, ml: "4px" }}
                    />
                  </Box>
                </Box>
              )}
            </Box>
          </Box>

          {/* ---------- Story ---------- */}
          <Box
            component="section"
            aria-label="About this video"
            sx={{
              maxWidth: 980,
              mx: "auto",
              px: { xs: 3, md: 4 },
              pt: { xs: 9, md: 14 },
            }}
          >
            <Typography
              sx={{
                ...font,
                fontWeight: 600,
                fontSize: { xs: "1.5rem", md: "2.15rem" },
                lineHeight: 1.25,
                letterSpacing: "-0.01em",
                color: C.text,
                maxWidth: 860,
              }}
            >
              {lead}
            </Typography>

            {body.length > 0 && (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                  columnGap: { md: 8 },
                  rowGap: 3,
                  mt: { xs: 5, md: 7 },
                }}
              >
                {body.map((p) => (
                  <Typography
                    key={p.slice(0, 40)}
                    sx={{
                      ...font,
                      color: C.muted,
                      fontSize: { xs: "1.05rem", md: "1.2rem" },
                      lineHeight: 1.6,
                      fontWeight: 500,
                    }}
                  >
                    {p}
                  </Typography>
                ))}
              </Box>
            )}

            {/* Facts */}
            <Box
              component="dl"
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
                m: 0,
                mt: { xs: 7, md: 10 },
                borderTop: `1px solid ${C.hairline}`,
              }}
            >
              {facts.map((f) => (
                <Box key={f.label} sx={{ pt: 3, pb: { xs: 3, md: 0 }, pr: 2 }}>
                  <Box
                    component="dt"
                    sx={{
                      ...font,
                      color: C.muted,
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      mb: 0.75,
                    }}
                  >
                    {f.label}
                  </Box>
                  <Box
                    component="dd"
                    sx={{
                      ...font,
                      m: 0,
                      fontSize: "1.15rem",
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {f.to ? (
                      <Box
                        component={RouterLink}
                        to={f.to}
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 1.25,
                          color: C.text,
                          fontSize: "inherit",
                          fontWeight: "inherit",
                          letterSpacing: "inherit",
                          textDecoration: "none",
                          "& .wp-svc-arrow": {
                            flexShrink: 0,
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: C.link,
                            backgroundColor: "rgba(41,151,255,0.14)",
                            transition: `transform .3s ${EASE}, background-color .3s ${EASE}, color .3s ${EASE}`,
                          },
                          "& .wp-svc-text": {
                            backgroundImage: `linear-gradient(${C.link}, ${C.link})`,
                            backgroundSize: "0% 1px",
                            backgroundPosition: "0 100%",
                            backgroundRepeat: "no-repeat",
                            transition: `background-size .35s ${EASE}`,
                          },
                          "&:hover .wp-svc-arrow": {
                            transform: "translateX(3px)",
                            backgroundColor: C.link,
                            color: "#fff",
                          },
                          "&:hover .wp-svc-text": { backgroundSize: "100% 1px" },
                          "&:focus-visible": {
                            outline: `2px solid ${C.link}`,
                            outlineOffset: 4,
                            borderRadius: "6px",
                          },
                        }}
                      >
                        <span className="wp-svc-text">{f.value}</span>
                        <span className="wp-svc-arrow" aria-hidden="true">
                          <ChevronRightRoundedIcon sx={{ fontSize: 20 }} />
                        </span>
                      </Box>
                    ) : (
                      f.value
                    )}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          {/* ---------- Keep watching ---------- */}
          <Box
            component="section"
            aria-labelledby="keep-watching-heading"
            sx={{ pt: { xs: 10, md: 16 }, pb: { xs: 10, md: 14 } }}
          >
            <Box
              sx={{
                maxWidth: 1240,
                mx: "auto",
                px: { xs: 3, md: 4 },
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 2,
                mb: { xs: 3, md: 4 },
              }}
            >
              <Typography
                id="keep-watching-heading"
                component="h2"
                sx={{
                  ...font,
                  fontWeight: 600,
                  fontSize: { xs: "1.75rem", md: "2.5rem" },
                  letterSpacing: "-0.01em",
                }}
              >
                Keep watching.
              </Typography>
              <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 1.5 }}>
                {[
                  {
                    dir: -1,
                    label: "Previous videos",
                    Icon: ChevronLeftRoundedIcon,
                  },
                  {
                    dir: 1,
                    label: "More videos",
                    Icon: ChevronRightRoundedIcon,
                  },
                ].map(({ dir, label, Icon }) => (
                  <Box
                    key={label}
                    component="button"
                    type="button"
                    aria-label={label}
                    onClick={() => scrollShelf(dir)}
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      border: 0,
                      cursor: "pointer",
                      color: C.text,
                      bgcolor: "#2a2a2d",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: `background-color .3s ${EASE}`,
                      "&:hover": { bgcolor: "#3a3a3d" },
                      "&:focus-visible": {
                        outline: `2px solid ${C.link}`,
                        outlineOffset: 2,
                      },
                    }}
                  >
                    <Icon />
                  </Box>
                ))}
              </Box>
            </Box>

            <Box
              ref={shelfRef}
              component="ul"
              sx={{
                listStyle: "none",
                m: 0,
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: {
                  xs: "78%",
                  sm: "44%",
                  md: "31%",
                  lg: "calc((1240px - 64px - 48px) / 3)",
                },
                gap: { xs: 2, md: 3 },
                overflowX: "auto",
                scrollSnapType: "x mandatory",
                scrollPaddingInline: {
                  xs: "24px",
                  md: "max(32px, calc((100vw - 1240px) / 2 + 32px))",
                },
                px: {
                  xs: 3,
                  md: "max(32px, calc((100vw - 1240px) / 2 + 32px))",
                },
                pb: 2,
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": { display: "none" },
              }}
            >
              {others.map((v) => (
                <Box
                  component="li"
                  key={v.slug}
                  sx={{ scrollSnapAlign: "start" }}
                >
                  <VideoCard video={v} />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <CallToAction />
        <QuickLinks />
        <Footer />
      </Box>
    </>
  );
}
