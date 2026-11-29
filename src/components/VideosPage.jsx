// src/components/VideosPage.jsx
// /videos — hub that links to every video watch page (/videos/:slug).
// Carries no VideoObject schema itself: each video is described on its own
// watch page, which is the page Google should index the video for.
import { Box, Typography, Container, Grid } from "@mui/material";
import SEO from "./SEO";
import QuickLinks from "./SubQuickLinks";
import Footer from "./key-components/Footer";
import VideoCard from "./VideoCard";
import { appleFontScope } from "../utils/appleType";
import { videos, VIDEO_SITE as SITE } from "../data/videoData";

export default function VideosPage() {
  const canonical = `${SITE}/videos`;

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: "Videos | Tint Tek Plus",
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", name: "Tint Tek Plus", url: SITE },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: videos.map((v, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE}/videos/${v.slug}`,
        name: v.title,
      })),
    },
  };

  const breadcrumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Videos", item: canonical },
    ],
  };

  return (
    <>
      <SEO
        title="Window Tint, PPF & Ceramic Coating Videos | Tint Tek Plus"
        description="Watch Tint Tek Plus at work in Garland, TX: window tint, paint protection film, ceramic coating, windshield protection, and customer stories."
        canonical={canonical}
        image={`${SITE}${videos[1].poster}`}
        jsonLd={[collectionLd, breadcrumbsLd]}
      />

      <Box
        sx={{
          background: `
            radial-gradient(circle at top left, rgba(39,148,210,0.15), transparent 50%),
            radial-gradient(circle at bottom right, rgba(77,184,240,0.15), transparent 50%),
            linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 100%)
          `,
          color: "#fff",
          minHeight: "100vh",
        }}
      >
        <Container maxWidth="lg" sx={{ ...appleFontScope, pt: { xs: 14, md: 18 }, pb: { xs: 6, md: 10 } }}>
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Typography
              variant="overline"
              sx={{ color: "#2794d2", fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.12em", display: "block", mb: 2 }}
            >
              TINT TEK PLUS ON VIDEO
            </Typography>
            <Typography
              component="h1"
              sx={{ fontWeight: 800, fontSize: { xs: "2.1rem", md: "3rem" }, lineHeight: 1.1, mb: 2 }}
            >
              See Our Work{" "}
              <Box component="span" sx={{ color: "#4db8f0" }}>
                Up Close
              </Box>
            </Typography>
            <Typography
              sx={{ color: "rgba(255,255,255,0.72)", maxWidth: 760, mx: "auto", fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.7 }}
            >
              Installs filmed in our Garland, Texas shop and on site across Dallas–Fort Worth: window
              tint, paint protection film, ceramic coating, windshield protection, and a word from one
              of our customers.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {videos.map((v) => (
              <Grid item xs={12} sm={6} md={4} key={v.slug}>
                <VideoCard video={v} headingComponent="h2" showSummary />
              </Grid>
            ))}
          </Grid>
        </Container>
        <QuickLinks />
        <Footer />
      </Box>
    </>
  );
}
