import React from "react";
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Breadcrumbs,
  Link as MuiLink,
  Paper,
  Stack,
  Button,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { colors } from "../colors";

const faqSections = [
  {
    heading: "Crackers FAQs",
    items: [
      {
        question: "What types of crackers are available?",
        answer: (
          <>
            We offer a wide variety of eco friendly crackers and fireworks, including sparklers, flower pots, rockets, chakkars, garlands, fountains, sky shots, gift boxes and other festival collections. Visit our{" "}
            <MuiLink component={Link} to="/new-arrivals" color="primary" fontWeight={600}>
              New Arrivals
            </MuiLink>{" "}
            or{" "}
            <MuiLink component={Link} to="/home" color="primary" fontWeight={600}>
              Explore Our Crackers
            </MuiLink>{" "}
            collection.
          </>
        ),
        schemaText:
          "We offer a wide variety of eco friendly crackers and fireworks, including sparklers, flower pots, rockets, chakkars, garlands, fountains, sky shots, gift boxes and other festival collections.",
      },
      {
        question: "How can I check the available crackers?",
        answer: (
          <>
            You can visit our{" "}
            <MuiLink component={Link} to="/home" color="primary" fontWeight={600}>
              Products section
            </MuiLink>{" "}
            to explore the available crackers and fireworks collection with updated 2026 prices.
          </>
        ),
        schemaText:
          "You can visit our Products section at https://www.sripadmavathicrackers.com/home to explore the available crackers and fireworks collection.",
      },
      {
        question: "Where can I find the latest crackers collection?",
        answer: (
          <>
            Visit our{" "}
            <MuiLink component={Link} to="/home" color="primary" fontWeight={600}>
              Products page
            </MuiLink>{" "}
            or{" "}
            <MuiLink component={Link} to="/new-arrivals" color="primary" fontWeight={600}>
              New Arrivals page
            </MuiLink>{" "}
            to explore the latest crackers and fireworks collection.
          </>
        ),
        schemaText:
          "Visit our Products page or New Arrivals page to explore the latest crackers and fireworks collection.",
      },
      {
        question: "Are festival gift boxes available?",
        answer:
          "Festival gift boxes and combo collections are available depending on the current product range. Customers can contact our team for festive availability and customization.",
        schemaText:
          "Festival gift boxes and combo collections are available depending on the current product range. Customers can contact our team for availability.",
      },
    ],
  },
  {
    heading: "Location",
    items: [
      {
        question: "Where is Sri Padmavathi Crackers located?",
        answer:
          "Sri Padmavathi Crackers is located at 14/496/8, Anuppankulam, Sivakasi – 626189, Tamil Nadu, India.",
        schemaText:
          "Sri Padmavathi Crackers is located at 14/496/8, Anuppankulam, Sivakasi – 626189, Tamil Nadu.",
      },
      {
        question: "How can I contact Sri Padmavathi Crackers?",
        answer: (
          <>
            You can{" "}
            <MuiLink component={Link} to="/contact" color="primary" fontWeight={600}>
              contact our team
            </MuiLink>{" "}
            at +91 99525 61300 / +91 96551 21440 or email padmavathicrackers@gmail.com.
            <br />
            <br />
            <strong>Location:</strong> 14/496/8, Anuppankulam, Sivakasi – 626189, Tamil Nadu
          </>
        ),
        schemaText:
          "You can contact us at +91 99525 61300 / +91 96551 21440 or email padmavathicrackers@gmail.com. Location: 14/496/8, Anuppankulam, Sivakasi – 626189, Tamil Nadu.",
      },
    ],
  },
  {
    heading: "Cracker Order FAQs",
    items: [
      {
        question: "Do you offer wholesale crackers?",
        answer:
          "Yes. Sri Padmavathi Crackers accepts wholesale and bulk enquiries based on product availability and customer requirements at factory-direct pricing.",
        schemaText:
          "Yes. Sri Padmavathi Crackers accepts wholesale and bulk enquiries based on product availability and customer requirements.",
      },
      {
        question: "How can I enquire about product prices?",
        answer: (
          <>
            You can browse the full{" "}
            <MuiLink component={Link} to="/home" color="primary" fontWeight={600}>
              Sivakasi Crackers Price List
            </MuiLink>{" "}
            online or{" "}
            <MuiLink component={Link} to="/contact" color="primary" fontWeight={600}>
              contact our team
            </MuiLink>{" "}
            via phone or WhatsApp for product availability and wholesale pricing details.
          </>
        ),
        schemaText:
          "You can contact our team through the phone number or enquiry option available on our website for product availability and pricing details.",
      },
      {
        question: "Do you accept bulk requirements?",
        answer:
          "Yes. Customers with bulk or wholesale requirements for festivals, weddings, or corporate events can contact our team to discuss their requirements.",
        schemaText:
          "Yes. Customers with bulk or wholesale requirements can contact our team to discuss their requirements.",
      },
      {
        question: "How can I enquire about wholesale requirements and payment?",
        answer:
          "Customers looking for wholesale or bulk requirements can contact our team with their product list and quantity. We support convenient payment methods including UPI, bank transfer, and net banking once your estimate is confirmed.",
        schemaText:
          "Customers looking for wholesale or bulk requirements can contact our team with their product and quantity requirements. We support UPI, bank transfer, and net banking after estimate confirmation.",
      },
    ],
  },
  {
    heading: "Crackers Delivery Information",
    items: [
      {
        question: "How are crackers packed and delivered across India?",
        answer: (
          <>
            All orders are packed in sturdy special cartons and dispatched through registered transport service providers across Tamil Nadu, Karnataka, Kerala, Telangana, Andhra Pradesh, and other serviceable regions. Read our{" "}
            <MuiLink component={Link} to="/shipping-policy" color="primary" fontWeight={600}>
              Shipping Policy
            </MuiLink>{" "}
            for full details.
          </>
        ),
        schemaText:
          "All orders are packed in special cartons and dispatched through registered transport service providers across Tamil Nadu, Karnataka, Kerala, Telangana, Andhra Pradesh, and other serviceable regions.",
      },
    ],
  },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqSections.flatMap((section) =>
    section.items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.schemaText,
      },
    }))
  ),
};

const FaqPage = () => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: colors.white20, pt: { xs: 12, md: 15 }, pb: 10 }}>
      <Helmet htmlAttributes={{ lang: "en" }}>
        <title>FAQs | Sri Padmavathi Crackers</title>
        <meta
          name="description"
          content="Find answers to FAQs about Sri Padmavathi Crackers, including location, ordering, payment, delivery, wholesale price and product details. Get help today."
        />
        <meta
          name="keywords"
          content="Sri Padmavathi Crackers FAQs, Crackers FAQs, Cracker Order FAQs, Crackers Delivery Information, Sivakasi crackers location"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.sripadmavathicrackers.com/faq" />
        <meta property="og:title" content="FAQs | Sri Padmavathi Crackers" />
        <meta
          property="og:description"
          content="Find answers to FAQs about Sri Padmavathi Crackers, including location, ordering, payment, delivery, wholesale price and product details. Get help today."
        />
        <meta property="og:url" content="https://www.sripadmavathicrackers.com/faq" />
        <meta property="og:image" content="https://www.sripadmavathicrackers.com/logo.jpeg" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify(faqStructuredData)}
        </script>
      </Helmet>

      <Container maxWidth="md">
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4 }}>
          <MuiLink component={Link} to="/" color="inherit">
            Home
          </MuiLink>
          <Typography color="text.primary">FAQs</Typography>
        </Breadcrumbs>

        <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 4, bgcolor: "white", boxShadow: "0 10px 40px rgba(0,0,0,0.05)" }}>
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2rem", md: "2.5rem" },
              color: colors.primaryRed,
              mb: 4,
              textAlign: "center",
            }}
          >
            Frequently Asked Questions – Sri Padmavathi Crackers
          </Typography>

          {faqSections.map((section, sectionIdx) => (
            <Box key={section.heading} sx={{ mt: sectionIdx === 0 ? 2 : 5 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  fontWeight: 700,
                  color: colors.darkRed,
                  mb: 2,
                  pb: 1,
                  borderBottom: `2px solid ${colors.lightGray}`,
                }}
              >
                {section.heading}
              </Typography>

              {section.items.map((faq, index) => (
                <Accordion
                  key={`${sectionIdx}-${index}`}
                  elevation={0}
                  sx={{
                    mb: 2,
                    "&:before": { display: "none" },
                    border: `1px solid ${colors.gray70}`,
                    borderRadius: "8px !important",
                    overflow: "hidden",
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: colors.primaryRed }} />}
                    aria-controls={`panel-${sectionIdx}-${index}-content`}
                    id={`panel-${sectionIdx}-${index}-header`}
                    sx={{
                      bgcolor: "#fafafa",
                      "& .MuiAccordionSummary-content": {
                        my: 2,
                      },
                    }}
                  >
                    <Typography component="h3" sx={{ fontWeight: 600, fontSize: "1.1rem", color: colors.darkGray }}>
                      {faq.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ p: 3, bgcolor: "white" }}>
                    <Typography component="div" sx={{ color: colors.gray50, lineHeight: 1.6, fontSize: "1.05rem" }}>
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          ))}

          {/* Helpful Internal Links */}
          <Box sx={{ mt: 5, pt: 3, borderTop: `1px solid ${colors.gray70}`, textAlign: "center" }}>
            <Typography variant="body1" sx={{ color: colors.darkGray, fontWeight: 600, mb: 2 }}>
              Explore More Pages
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1.5} justifyContent="center">
              <Button component={Link} to="/home" variant="outlined" size="small" sx={{ borderColor: colors.primaryRed, color: colors.primaryRed, fontWeight: 600 }}>
                Explore Our Crackers
              </Button>
              <Button component={Link} to="/about" variant="outlined" size="small" sx={{ borderColor: colors.primaryRed, color: colors.primaryRed, fontWeight: 600 }}>
                About Sri Padmavathi Crackers
              </Button>
              <Button component={Link} to="/blogs" variant="outlined" size="small" sx={{ borderColor: colors.primaryRed, color: colors.primaryRed, fontWeight: 600 }}>
                Read Our Latest Blogs
              </Button>
              <Button component={Link} to="/contact" variant="outlined" size="small" sx={{ borderColor: colors.primaryRed, color: colors.primaryRed, fontWeight: 600 }}>
                Contact Our Team
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default FaqPage;
