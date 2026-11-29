// src/components/BrandProducts.jsx
// "Products we install" section on /brands/:brand.
//
// Apple-style lineup list, matching PageIntro: a centered header, then one row
// per product (name · description · best for) separated by hairlines. Works
// the same for 2 products (ExoShield) or 5 (LLumar), where a card grid would
// leave orphans or look sparse. On phones each row stacks.
import PropTypes from "prop-types";
import { Box, Typography } from "@mui/material";
import { appleFontScope } from "../utils/appleType";

const C = {
  text: "#f5f5f7",
  muted: "#a1a1a6",
  eyebrow: "#4db8f0",
  hairline: "rgba(255,255,255,0.12)",
};

export default function BrandProducts({ brandName, products }) {
  if (!products?.length) return null;

  return (
    <Box
      component="section"
      aria-labelledby="brand-products-heading"
      sx={{ ...appleFontScope, color: C.text, py: { xs: 8, md: 14 } }}
    >
      {/* ---------- Header ---------- */}
      <Box sx={{ textAlign: "center", maxWidth: 820, mx: "auto", px: 1, mb: { xs: 5, md: 8 } }}>
        <Typography
          component="p"
          sx={{
            color: C.eyebrow,
            fontSize: { xs: "0.95rem", md: "1.1rem" },
            fontWeight: 600,
            mb: { xs: 1.5, md: 2 },
          }}
        >
          The {brandName} lineup
        </Typography>
        <Typography
          id="brand-products-heading"
          component="h2"
          sx={{
            fontWeight: 600,
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3.25rem" },
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            mb: { xs: 2, md: 2.5 },
            textWrap: "balance",
          }}
        >
          {brandName} products we install.
        </Typography>
        <Typography
          sx={{
            color: C.muted,
            fontSize: { xs: "1.05rem", md: "1.25rem" },
            fontWeight: 500,
            lineHeight: 1.5,
            textWrap: "balance",
          }}
        >
          During your consultation, we&apos;ll recommend the right {brandName} product for your
          vehicle, goals, and budget.
        </Typography>
      </Box>

      {/* ---------- Lineup ---------- */}
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          maxWidth: 1080,
          mx: "auto",
          borderBottom: `1px solid ${C.hairline}`,
        }}
      >
        {products.map((product) => (
          <Box
            component="li"
            key={product.name}
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1fr)" },
              columnGap: { md: 6 },
              rowGap: { xs: 1.5, md: 0 },
              alignItems: "baseline",
              py: { xs: 3.5, md: 4.5 },
              px: { xs: 0.5, md: 1 },
              borderTop: `1px solid ${C.hairline}`,
            }}
          >
            <Typography
              component="h3"
              sx={{
                fontWeight: 600,
                fontSize: { xs: "1.35rem", md: "1.5rem" },
                lineHeight: 1.2,
                letterSpacing: "-0.015em",
              }}
            >
              {product.name}
            </Typography>

            <Typography
              sx={{
                color: C.muted,
                fontSize: { xs: "1.02rem", md: "1.08rem" },
                fontWeight: 500,
                lineHeight: 1.55,
              }}
            >
              {product.description}
            </Typography>

            <Box sx={{ mt: { xs: 0.5, md: 0 } }}>
              <Typography
                component="p"
                sx={{
                  color: C.eyebrow,
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  mb: 0.5,
                }}
              >
                Best for
              </Typography>
              <Typography
                sx={{ color: C.text, fontSize: "1rem", fontWeight: 500, lineHeight: 1.45 }}
              >
                {product.bestFor}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

BrandProducts.propTypes = {
  brandName: PropTypes.string.isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      bestFor: PropTypes.string,
    })
  ),
};
