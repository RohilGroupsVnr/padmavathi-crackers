// src/pages/AboutPage.jsx
import React from "react";
import {
  Box,
  Container,
  Typography,
  Breadcrumbs,
  Link,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Helmet } from "react-helmet-async";
import { Link as RouterLink } from "react-router-dom";
import { colors } from "../colors";

// Component imports
import AboutText from "../components/AboutText";
import WhyChooseUs from "../components/WhyChooseUs";
import SafetyTips from "../components/SafetyTips";

// Banner image (make sure this file exists in src/assets/banner/)
import bannerImage from "../assets/banner/aboutPage.jpg";

export default function AboutPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      <Helmet htmlAttributes={{ lang: "en" }}>
        <title>Sri Padmavathi | Famous Fireworks | Whole sale Crackers Shop in Sivakasi</title>
        <meta
          name="description"
          content="Learn more about Sri Padmavathi Crackers, a trusted Whole sale crackers shop in Sivakasi. Explore our range of fireworks and make your celebrations memorable."
        />
        <meta
          name="keywords"
          content="Whole Sale Cracker Shop in Sivakasi, Sri Padmavathi Crackers, Famous Fireworks Sivakasi, wholesale crackers online"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.sripadmavathicrackers.com/about" />
        <meta property="og:title" content="Sri Padmavathi | Famous Fireworks | Whole sale Crackers Shop in Sivakasi" />
        <meta
          property="og:description"
          content="Learn more about Sri Padmavathi Crackers, a trusted Whole sale crackers shop in Sivakasi. Explore our range of fireworks and make your celebrations memorable."
        />
        <meta property="og:url" content="https://www.sripadmavathicrackers.com/about" />
        <meta property="og:image" content="https://www.sripadmavathicrackers.com/logo.jpeg" />
        <meta property="og:type" content="website" />
      </Helmet>
      {/* Hero Banner Section */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "280px", sm: "320px", md: "420px", lg: "480px" },
          backgroundImage: `url(${bannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          textAlign: "center",
        }}
      >
        {/* Dark overlay with slight gradient for better text readability */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            // background:
            //   "linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0.65))",
            zIndex: 1,
          }}
        />

        {/* Content on top */}
        <Box sx={{ position: "relative", zIndex: 2, px: 3 }}>
          <Typography
            variant={isMobile ? "h4" : "h3"}
            component="h1"
            sx={{
              fontWeight: "bold",
              mb: 2,
              letterSpacing: "-0.5px",
            }}
          >
            About us-Sri Padmavathi Whole sale Crackers Shop in Sivakasi
          </Typography>

          <Breadcrumbs
            separator="›"
            sx={{
              justifyContent: "center",
              display: "flex",
              color: "inherit",
              "& .MuiBreadcrumbs-separator": { color: "inherit" },
            }}
          >
            <Link
              component={RouterLink}
              underline="hover"
              color="inherit"
              to="/"
              sx={{ fontWeight: 500 }}
            >
              Home
            </Link>
            <Typography color="inherit">About</Typography>
          </Breadcrumbs>
        </Box>
      </Box>

      {/* Main Content Sections */}
      <Box>
        <AboutText />
        <WhyChooseUs />
        <SafetyTips />
      </Box>
    </Box>
  );
}
