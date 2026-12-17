import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import fs from 'fs'

const __dirname = dirname(fileURLToPath(import.meta.url))

const routeSeoMetadata = [
  {
    route: 'home',
    title: 'Sivakasi Crackers Price List 2027 | Sri Padmavathi',
    description: 'Check the latest Sivakasi crackers price list at Sri Padmavathi Crackers. Explore cracker varieties, product details and prices for your celebrations.',
    keywords: 'Sivakasi Crackers Price List 2027 Whole sale and Retails, Sivakasi crackers price list, Sri Padmavathi Crackers price list',
  },
  {
    route: 'about',
    title: 'Sri Padmavathi | Famous Fireworks | Whole sale Crackers Shop in Sivakasi',
    description: 'Learn more about Sri Padmavathi Crackers, a trusted Whole sale crackers shop in Sivakasi. Explore our range of fireworks and make your celebrations memorable.',
    keywords: 'Whole Sale Cracker Shop in Sivakasi, Sri Padmavathi Crackers, Famous Fireworks Sivakasi, wholesale crackers online',
  },
  {
    route: 'new-arrivals',
    title: 'Latest Crackers Collection in Sivakasi | Sri Padmavathi Crackers',
    description: 'Explore Our latest crackers and fireworks new arrivals at Sri Padmavathi Crackers, Sivakasi. Discover new varieties and exciting options for your celebrations.',
    keywords: 'New/Latest crackers 2027 in Sivakasi, Latest Crackers Collection in Sivakasi, Premium New Arrival Crackers 2027, Sri Padmavathi Crackers',
  },
  {
    route: 'blogs',
    title: 'Crackers & Fireworks Online Blog | Sri Padmavathi Sivakasi',
    description: 'Explore the Sri Padmavathi Crackers blog for cracker guides, festive celebrations, safety tips, and the latest updates. Read our articles today.',
    keywords: 'Sivakasi Crackers Blog, Crackers & Fireworks Online Blog, Crackers Tips, Festival Crackers, Buying Guide, Price List, Cracker Safety Tips',
  },
  {
    route: 'faq',
    title: 'FAQs | Sri Padmavathi Crackers',
    description: 'Find answers to FAQs about Sri Padmavathi Crackers, including location, ordering, payment, delivery, wholesale price and product details. Get help today.',
    keywords: 'Sri Padmavathi Crackers FAQs, Crackers FAQs, Cracker Order FAQs, Crackers Delivery Information, Sivakasi crackers location',
  },
  {
    route: 'contact',
    title: 'Contact Us | Sri Padmavathi Crackers',
    description: 'Contact Sri Padmavathi Crackers for product details, cracker orders, and assistance. Get in touch with us for your festive celebrations.',
    keywords: 'Contact Sri Padmavathi Crackers, Sivakasi crackers contact, crackers order enquiry, Sri Padmavathi Crackers phone number',
  },
  {
    route: 'privacy-policy',
    title: 'Privacy Policy | Sri Padmavathi Crackers',
    description: 'Read the Privacy Policy of Sri Padmavathi Crackers Sivakasi to understand how we protect, store, and safeguard your personal and order enquiry data.',
    keywords: 'Sri Padmavathi Crackers Privacy Policy, Sivakasi crackers online privacy',
  },
  {
    route: 'terms-conditions',
    title: 'Terms & Conditions | Sri Padmavathi Crackers',
    description: 'Review the Terms and Conditions of Sri Padmavathi Crackers Sivakasi including minimum order values, delivery areas, packaging, and order confirmation policy.',
    keywords: 'Sri Padmavathi Crackers Terms and Conditions, Sivakasi crackers order terms',
  },
  {
    route: 'shipping-policy',
    title: 'Shipping Policy | Sri Padmavathi Crackers',
    description: 'Learn about Sri Padmavathi Crackers shipping & delivery areas across South India, minimum order amounts, special carton packaging, and transport partners.',
    keywords: 'Sri Padmavathi Crackers Shipping Policy, Sivakasi crackers delivery',
  },
]

const escapeHtmlAttr = (str) =>
  str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function generateRouteHtmlPlugin() {
  return {
    name: 'generate-route-html',
    closeBundle() {
      const distDir = join(__dirname, 'dist')
      const indexPath = join(distDir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      const baseHtml = fs.readFileSync(indexPath, 'utf-8')
      for (const meta of routeSeoMetadata) {
        const canonicalUrl = `https://www.sripadmavathicrackers.com/${meta.route}`
        const safeTitle = escapeHtmlAttr(meta.title)
        const safeDesc = escapeHtmlAttr(meta.description)
        const safeKeywords = escapeHtmlAttr(meta.keywords)

        const routeHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<link[^>]*rel="canonical"[^>]*data-rh="true" \/>/,
            `<link id="canonical-link" rel="canonical" href="${canonicalUrl}" data-rh="true" />`
          )
          .replace(
            /<meta name="description" content="[^"]*" data-rh="true" \/>/,
            `<meta name="description" content="${safeDesc}" data-rh="true" />`
          )
          .replace(
            /<meta name="keywords" content="[^"]*" data-rh="true" \/>/,
            `<meta name="keywords" content="${safeKeywords}" data-rh="true" />`
          )
          .replace(
            /<meta property="og:title" content="[^"]*" data-rh="true" \/>/,
            `<meta property="og:title" content="${safeTitle}" data-rh="true" />`
          )
          .replace(
            /<meta property="og:description" content="[^"]*" data-rh="true" \/>/,
            `<meta property="og:description" content="${safeDesc}" data-rh="true" />`
          )
          .replace(
            /<meta property="og:url" content="[^"]*" data-rh="true" \/>/,
            `<meta property="og:url" content="${canonicalUrl}" data-rh="true" />`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*" data-rh="true" \/>/,
            `<meta name="twitter:title" content="${safeTitle}" data-rh="true" />`
          )
          .replace(
            /<meta name="twitter:description" content="[^"]*" data-rh="true" \/>/,
            `<meta name="twitter:description" content="${safeDesc}" data-rh="true" />`
          )

        const routeDir = join(distDir, meta.route)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(join(routeDir, 'index.html'), routeHtml, 'utf-8')
      }
    },
  }
}

export default defineConfig({
  root: __dirname,
  plugins: [react(), generateRouteHtmlPlugin()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom', 'react-helmet-async'],
          mui: ['@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled'],
        }
      }
    }
  }
})
