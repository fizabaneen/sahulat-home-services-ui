# Sahulat | FemHack 2026

## Project overview

### Problem

Finding local service providers and comparing availability can be difficult.

### Architecture

A React and Vite frontend uses a synthetic provider directory, localStorage for bookings and English/Urdu language support.

### Impact

Demonstrates searchable provider profiles, validated booking forms and a bilingual mobile-first experience.


Sahulat is a responsive frontend for finding and booking trusted everyday services in Karachi. It follows the Sahulat light-mode design system and keeps the hackathon scope frontend-only: provider data comes from `Sahulat_Data_Pack/clean/providers.json`, and bookings are stored in browser `localStorage`.

This workspace was supplied as a React/Vite application, so the existing stack and route structure have been retained rather than replaced with a second vanilla-JavaScript implementation.

## Design System

| Token | Value | Use |
| --- | --- | --- |
| Sahulat Green | `#1E7A3E` | Primary actions and active states |
| Fresh Green | `#2E9B4F` | Verification and success accents |
| Sahulat Blue | `#1D5FA8` | Secondary actions, information, and focus |
| Ink | `#0F2A4A` | Headings and emphasis |
| Mint Surface | `#F3F8F4` | Cards and subtle surfaces |
| White | `#FFFFFF` | Main page background |
| Body Text | `#2B3644` | Paragraphs and supporting text |

Inter is used for English and Noto Nastaliq Urdu for Urdu. The layout is mobile-first and supports 375px, 768px, and 1280px widths.

## Features

- Karachi-focused home page with service and area search
- Four category links for Home Services, Health, Bills & Top-ups, and Education
- Provider search, category and area filters, verified-only toggle, and live result count
- Provider profiles with rating, experience, service areas, verification, and estimated price
- Validated booking form with inline errors, Pakistani phone validation, date checks, and time slots
- Booking records saved under `sahulat_bookings` in localStorage
- My Bookings status filters and demo progression from Pending to Confirmed to Completed, with cancellation confirmation
- Live booking count in the navigation
- English/Urdu toggle with RTL support
- Keyboard focus styles, labels, accessible status feedback, and responsive navigation

## Project Structure

```text
src/
	components/   Shared navigation, provider cards, and booking form
	pages/        Home, provider listing/profile, booking, and bookings screens
	utils/        Provider normalization, validation, and localStorage helpers
	i18n.js       English/Urdu dictionaries and language state
	index.css     Sahulat tokens and shared component styles
Sahulat_Data_Pack/clean/
	providers.json Synthetic provider directory used by the app
```

## Run Locally

Prerequisites: Node.js and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite. Validate the production bundle and source lint with:

```bash
npm run build
npm run lint
```

## Screenshots

Capture the app at the rubric widths before submission and save the images here:

- Mobile, 375px: `screenshots/mobile-375.png`
- Tablet, 768px: `screenshots/tablet-768.png`
- Desktop, 1280px: `screenshots/desktop-1280.png`

## AI Tools Declaration

GitHub Copilot was used to assist with code scaffolding, UI styling, and implementation review. The project remains frontend-only; no backend service or database is used.

## Credits

Created by **Fiza Baneen Khan**, Software Engineer, for Hackathon 2026 at Saylani Ibn-e-Adam.

- [LinkedIn](https://www.linkedin.com/in/fizabaneen/)
- [GitHub](https://github.com/fizabaneen)
- [X](https://x.com/fizabaneen)
- [Portfolio](https://www.fizabaneen.com)
