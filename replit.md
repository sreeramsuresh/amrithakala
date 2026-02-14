# Amrithakala Creations

## Overview
A React-based website for Amrithakala Creations, a Kerala arts and cultural organization. Built with React, Vite, MUI (Material UI), and i18next for multilingual support (Malayalam/English).

## Recent Changes
- 2026-02-14: Built gallery page with Swiper carousel (coverflow effect) and responsive grid card layout with lightbox, featuring 8 Kerala cultural performance images
- 2026-02-14: Built comprehensive booking form matching Zoho Agreement Form (name, address, phone, drama selection, venue, date/time, payment with UPI, file upload, terms & conditions, e-signature)
- 2026-02-14: Restored original Shivaji Maharaj mobile background image
- 2026-02-14: Replaced home page background images with Kerala drama stage pictures (both desktop and mobile versions)
- 2026-02-14: Configured Vite for Replit environment (port 5000, allowed hosts)

## Project Architecture
- **Framework**: React 19 + Vite 7
- **UI Library**: MUI (Material UI) v7 with Emotion styled components
- **Routing**: React Router DOM v7
- **i18n**: i18next with Malayalam and English locales
- **Project Root**: `amrithakala-creations-develop/`

### Key Directories
- `src/pages/` - Page components (Home, AboutUs, Bookings, Gallery)
- `src/components/` - Shared components (Navbar, Footer, LanguageToggle)
- `src/assets/images/` - Image assets including background images
- `src/theme/` - Theme configuration, animations, responsive fonts
- `src/i18n/` - Internationalization config and locale files

## Running
- Dev server: `cd amrithakala-creations-develop && npm run dev` (port 5000)
