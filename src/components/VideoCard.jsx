// src/components/VideoCard.jsx
// Thumbnail card linking to a video watch page (/videos/:slug). Used by the
// watch page's "Keep watching" row and the /videos hub.
import PropTypes from "prop-types";
import { Link as RouterLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { formatDuration } from "../data/videoData";
import { APPLE_FONT, appleFontScope } from "../utils/appleType";


export default function VideoCard({ video, headingComponent = "h3", showSummary = false }) {
  return (
    <Box
      component={RouterLink}
      to={`/videos/${video.slug}`}
      sx={{
        display: "block",
        textDecoration: "none",
        color: "#f5f5f7",
        ...appleFontScope,
        "&:hover .vc-thumb img": { transform: "scale(1.04)" },
        "&:hover .vc-play": { opacity: 1, transform: "translate(-50%, -50%) scale(1)" },
        "&:focus-visible": { outline: "2px solid #2997ff", outlineOffset: 6, borderRadius: "22px" },
      }}
    >
      <Box
        className="vc-thumb"
        sx={{
          position: "relative",
          aspectRatio: "16 / 10",
          borderRadius: "20px",
          overflow: "hidden",
          backgroundColor: "#1d1d1f",
        }}
      >
        <Box
          component="img"
          src={video.poster}
          alt={`${video.title} video thumbnail`}
          loading="lazy"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform .6s cubic-bezier(.25,.1,.25,1)",
          }}
        />
        <Box
          className="vc-play"
          aria-hidden="true"
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 56,
            height: 56,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            backgroundColor: "rgba(255,255,255,0.18)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            opacity: 0,
            transform: "translate(-50%, -50%) scale(0.9)",
            transition: "opacity .3s, transform .3s",
          }}
        >
          <PlayArrowRoundedIcon sx={{ fontSize: 32 }} />
        </Box>
      </Box>
      <Typography
        component="p"
        sx={{
          fontFamily: APPLE_FONT,
          color: "#86868b",
          fontSize: "0.8rem",
          fontWeight: 600,
          letterSpacing: "0.02em",
          mt: 2,
          mb: 0.5,
        }}
      >
        {formatDuration(video.duration)}
      </Typography>
      <Typography
        component={headingComponent}
        sx={{
          fontFamily: APPLE_FONT,
          fontWeight: 600,
          fontSize: "1.1rem",
          lineHeight: 1.3,
          letterSpacing: "-0.01em",
        }}
      >
        {video.title}
      </Typography>
      {showSummary && (
        <Typography
          sx={{ fontFamily: APPLE_FONT, color: "#86868b", fontSize: "0.95rem", lineHeight: 1.5, mt: 1 }}
        >
          {video.metaDescription}
        </Typography>
      )}
    </Box>
  );
}

VideoCard.propTypes = {
  video: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    poster: PropTypes.string.isRequired,
    duration: PropTypes.string.isRequired,
    metaDescription: PropTypes.string,
  }).isRequired,
  headingComponent: PropTypes.string,
  showSummary: PropTypes.bool,
};
