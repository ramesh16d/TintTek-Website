// src/components/CityMedia.jsx
// Visual sections for the city landing pages (/locations/:city):
//  - CityVideoReel: row of short service clips (web-encoded MP4 + poster).
//    Desktop plays a clip on hover; touch devices autoplay the clip that is
//    in view. Nothing preloads, and nothing autoplays with reduced motion or
//    Data Saver on.
//  - CityPhotoGallery: bento mosaic of recent installs from /public/gallery.
//  - getCityPhotos(slug): rotates the photo pool per city so each location
//    page shows a different set (and no photo repeats on the same page).
//  - getServicePhotos(serviceId): same pool for the vehicle service pages,
//    with photos of that service first.
// The reel and gallery take optional title/subtitle overrides so the service
// pages can reuse them without city wording.
import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link as RouterLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

const ACCENT = "#2794d2";
const ACCENT_LIGHT = "#4db8f0";

/* ------------------------------- Content ------------------------------- */

const REEL = [
  {
    name: "ppf",
    title: "Paint Protection Film",
    blurb: "Self-healing STEK film",
    to: "/services/vehicle-paint-protection",
  },
  {
    name: "ceramic",
    title: "Ceramic Coating",
    blurb: "Gtechniq gloss & protection",
    to: "/services/ceramic-coating",
  },
  {
    name: "windshield",
    title: "Windshield Protection",
    blurb: "Chip-resistant clear film",
    to: "/services/windshield-protection-film",
  },
  {
    name: "headlight",
    title: "Headlight & Taillight",
    blurb: "Tint and protection film",
    to: "/services/headlight-services",
  },
];

const PHOTO_POOL = [
  { file: "Tint Tek-25", caption: "PPF going onto an SUV hood", tag: "Paint Protection" },
  { file: "Tint Tek-42", caption: "Jeep Grand Cherokee, fully tinted", tag: "Window Tint" },
  { file: "gallery10-output", caption: "Tesla tint install in progress", tag: "Tesla" },
  { file: "Tint Tek-69", caption: "Shaping film before it touches the glass", tag: "Craftsmanship" },
  { file: "Tint Tek-87", caption: "Lifted F-150 with full tint", tag: "Trucks" },
  { file: "gallery6-output", caption: "Mercedes-Maybach in for protection", tag: "Luxury" },
  { file: "Tint Tek-64", caption: "Side-window tint on a Ram pickup", tag: "Window Tint" },
  { file: "gallery8-output", caption: "Full-hood paint protection film", tag: "Paint Protection" },
  { file: "Tint Tek-80", caption: "G-Wagon with blacked-out glass", tag: "Window Tint" },
  { file: "gallery5-output", caption: "Detail work on every edge", tag: "Craftsmanship" },
  { file: "Tint Tek-99", caption: "Honda Civic after ceramic tint", tag: "Window Tint" },
  { file: "gallery9-output", caption: "Film fitted to a windshield", tag: "Windshield" },
  { file: "Tint Tek-104", caption: "Squeegeeing tint onto a side window", tag: "Window Tint" },
  { file: "Tint Tek-2", caption: "Trimming film to an exact pattern", tag: "Craftsmanship" },
];

const photoSrc = (file) => `/gallery/${encodeURI(file)}.webp`;

// Stable small hash so a city always gets the same rotation (SSR == client).
function hashSlug(slug = "") {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

/** Returns { gallery: [5 photos], feature, install } for a city, no repeats. */
export function getCityPhotos(slug, cityName) {
  const start = hashSlug(slug) % PHOTO_POOL.length;
  const at = (i) => {
    const p = PHOTO_POOL[(start + i) % PHOTO_POOL.length];
    return {
      ...p,
      src: photoSrc(p.file),
      alt: `${p.caption} at Tint Tek Plus, serving ${cityName}, TX`,
    };
  };
  return {
    gallery: [0, 1, 2, 3, 4].map(at),
    feature: at(5),
    install: at(6),
  };
}

// Photo tags that best illustrate each vehicle service page, in priority order.
const SERVICE_PHOTO_TAGS = {
  "vehicle-window-tinting": ["Window Tint", "Trucks"],
  "tesla-window-tinting": ["Tesla", "Window Tint"],
  "vehicle-paint-protection": ["Paint Protection", "Luxury"],
  "windshield-protection-film": ["Windshield", "Craftsmanship"],
  "ceramic-coating": ["Luxury", "Paint Protection"],
  "vehicle-paint-correction": ["Luxury", "Paint Protection"],
  "headlight-services": ["Craftsmanship", "Luxury"],
};

/** Returns 5 gallery photos for a service page: matching tags first, then a
 * stable rotation of the rest of the pool (SSR == client). */
export function getServicePhotos(serviceId) {
  const tags = SERVICE_PHOTO_TAGS[serviceId] || [];
  const start = hashSlug(serviceId) % PHOTO_POOL.length;
  const rotated = PHOTO_POOL.map((_, i) => PHOTO_POOL[(start + i) % PHOTO_POOL.length]);
  const rank = (p) => {
    const i = tags.indexOf(p.tag);
    return i === -1 ? tags.length : i;
  };
  return rotated
    .map((p, i) => ({ p, i }))
    .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i)
    .slice(0, 5)
    .map(({ p }) => ({
      ...p,
      src: photoSrc(p.file),
      alt: `${p.caption} at Tint Tek Plus in Garland, TX`,
    }));
}

/* ------------------------------ Shared bits ----------------------------- */

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
      <Typography
        variant="overline"
        sx={{
          color: ACCENT,
          fontSize: "0.9rem",
          fontWeight: 700,
          letterSpacing: "0.12em",
          display: "block",
          mb: 1.5,
        }}
      >
        {eyebrow}
      </Typography>
      <Typography
        component="h2"
        sx={{
          color: "#fff",
          fontWeight: 800,
          fontSize: { xs: "1.9rem", md: "2.75rem" },
          lineHeight: 1.15,
          mb: subtitle ? 1.5 : 0,
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          sx={{
            color: "rgba(255,255,255,0.72)",
            maxWidth: 720,
            mx: "auto",
            fontSize: { xs: "1rem", md: "1.1rem" },
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

SectionHeader.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

const canAutoplay = () => {
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  if (navigator.connection?.saveData) return false;
  return true;
};

const isTouch = () =>
  typeof window !== "undefined" && !!window.matchMedia?.("(hover: none)").matches;

/* ------------------------------ Video reel ------------------------------ */

function ReelTile({ item, cityName }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  // Touch devices: autoplay the tile that is mostly on screen.
  useEffect(() => {
    const v = ref.current;
    if (!v || !isTouch() || !canAutoplay() || typeof IntersectionObserver === "undefined") {
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.75 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const play = () => {
    const v = ref.current;
    if (v && canAutoplay() && !isTouch()) v.play().catch(() => {});
  };
  const pause = () => {
    const v = ref.current;
    if (v && !isTouch()) v.pause();
  };
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <Box
      onMouseEnter={play}
      onMouseLeave={pause}
      sx={{
        position: "relative",
        flex: { xs: "0 0 72%", sm: "0 0 44%", md: "1 1 0" },
        scrollSnapAlign: "center",
        aspectRatio: "9 / 14",
        borderRadius: { xs: "20px", md: "24px" },
        overflow: "hidden",
        backgroundColor: "#111",
        border: "1px solid rgba(77,184,240,0.18)",
        boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
        transition: "transform .4s cubic-bezier(.25,.1,.25,1), box-shadow .4s",
        "&:hover": {
          transform: { md: "translateY(-6px)" },
          boxShadow: "0 28px 60px rgba(39,148,210,0.28)",
        },
      }}
    >
      <Box
        component="video"
        ref={ref}
        src={`/videos/web/${item.name}.mp4`}
        poster={`/videos/web/${item.name}-poster.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${item.title} work by Tint Tek Plus for ${cityName} drivers`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />

      {/* Bottom gradient + caption */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.9) 100%)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          left: { xs: 16, md: 20 },
          right: { xs: 16, md: 20 },
          bottom: { xs: 16, md: 20 },
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            component="h3"
            sx={{ color: "#fff", fontWeight: 800, fontSize: { xs: "1.05rem", md: "1.15rem" }, lineHeight: 1.2 }}
          >
            {item.title}
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.75)", fontSize: "0.875rem", mb: 1 }}>
            {item.blurb}
          </Typography>
          <Box
            component={RouterLink}
            to={item.to}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              color: ACCENT_LIGHT,
              fontWeight: 700,
              fontSize: "0.875rem",
              textDecoration: "none",
              "&:hover": { color: "#fff" },
            }}
          >
            Learn more
            <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} aria-hidden="true" />
          </Box>
        </Box>
        <Box
          component="button"
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${item.title} video` : `Play ${item.title} video`}
          sx={{
            flexShrink: 0,
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.25)",
            backgroundColor: "rgba(39,148,210,0.85)",
            color: "#fff",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            backdropFilter: "blur(10px)",
            "&:hover": { backgroundColor: ACCENT_LIGHT },
            "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 2 },
          }}
        >
          {playing ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
        </Box>
      </Box>
    </Box>
  );
}

ReelTile.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    blurb: PropTypes.string,
    to: PropTypes.string.isRequired,
  }).isRequired,
  cityName: PropTypes.string.isRequired,
};

export function CityVideoReel({ cityName, title, subtitle, excludeTo }) {
  const items = excludeTo ? REEL.filter((item) => item.to !== excludeTo) : REEL;
  return (
    <Box component="section" aria-label="Our work on video" sx={{ py: { xs: 5, md: 8 } }}>
      <SectionHeader
        eyebrow="WATCH THE WORK"
        title={title || `Beyond Tint: Full Protection for ${cityName} Vehicles`}
        subtitle={subtitle || "Real installs filmed in our Garland shop."}
      />
      <Box
        sx={{
          display: "flex",
          gap: { xs: 2, md: 3 },
          overflowX: { xs: "auto", md: "visible" },
          scrollSnapType: { xs: "x mandatory", md: "none" },
          mx: { xs: -2, md: 0 },
          px: { xs: 2, md: 0 },
          pb: { xs: 1, md: 0 },
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {items.map((item) => (
          <ReelTile key={item.name} item={item} cityName={cityName} />
        ))}
      </Box>
    </Box>
  );
}

CityVideoReel.propTypes = {
  cityName: PropTypes.string.isRequired,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  // Hide the tile that links to this path (e.g. the service page it sits on).
  excludeTo: PropTypes.string,
};

/* ----------------------------- Photo gallery ---------------------------- */

export function CityPhotoGallery({ cityName, photos, title, subtitle }) {
  return (
    <Box component="section" aria-label="Recent installs" sx={{ py: { xs: 5, md: 8 } }}>
      <SectionHeader
        eyebrow="RECENT INSTALLS"
        title={title || `Work ${cityName} Drivers Trust`}
        subtitle={subtitle || "A few recent vehicles out of our climate-controlled install bays."}
      />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
          gridAutoRows: { xs: 150, sm: 200, md: 230 },
          gap: { xs: 1.5, md: 2 },
        }}
      >
        {photos.map((p, i) => (
          <Box
            key={p.file}
            component="figure"
            sx={{
              position: "relative",
              m: 0,
              overflow: "hidden",
              borderRadius: { xs: "16px", md: "20px" },
              backgroundColor: "#111",
              gridColumn: i === 0 ? "span 2" : "span 1",
              gridRow: i === 0 ? "span 2" : "span 1",
              "& img": { transition: "transform .7s cubic-bezier(.25,.1,.25,1)" },
              "&:hover img": { transform: "scale(1.06)" },
            }}
          >
            <Box
              component="img"
              src={p.src}
              alt={p.alt}
              loading="lazy"
              decoding="async"
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            <Box
              component="figcaption"
              sx={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                p: { xs: 1.25, md: 2 },
                background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)",
              }}
            >
              <Typography
                component="span"
                sx={{
                  display: "block",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: { xs: "0.8rem", md: i === 0 ? "1.1rem" : "0.95rem" },
                  lineHeight: 1.3,
                }}
              >
                {p.caption}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ textAlign: "center", mt: { xs: 3, md: 4 } }}>
        <Box
          component={RouterLink}
          to="/gallery"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            color: ACCENT_LIGHT,
            fontWeight: 700,
            textDecoration: "none",
            border: "1px solid rgba(77,184,240,0.4)",
            borderRadius: 999,
            px: 3,
            py: 1.25,
            transition: "all .25s",
            "&:hover": { color: "#fff", backgroundColor: "rgba(39,148,210,0.2)" },
          }}
        >
          View the full gallery
          <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />
        </Box>
      </Box>
    </Box>
  );
}

CityPhotoGallery.propTypes = {
  cityName: PropTypes.string.isRequired,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  photos: PropTypes.arrayOf(
    PropTypes.shape({
      file: PropTypes.string.isRequired,
      src: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
      caption: PropTypes.string.isRequired,
      tag: PropTypes.string,
    })
  ).isRequired,
};
