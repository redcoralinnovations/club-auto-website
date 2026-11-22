# ClubAuto marketing website

A responsive React, TypeScript and Vite marketing site for ClubAuto. The page uses replaceable product screenshots and keeps brand, enquiry and legal-link settings in one small configuration module.

## Run locally

```sh
npm install
npm run dev
```

Run the production checks with:

```sh
npm run lint
npm run build
```

The static production output is written to `dist/`. Deploy that directory to the chosen static host. The site currently uses a single page with in-page navigation.

## Update brand and enquiry details

Edit `src/data/brand.ts`:

- `productName`, `companyName` and `logoSrc` control the wordmark and footer identity. Add the logo asset under `public/` and set `logoSrc` to its public URL; if it is missing, a letter mark is shown instead.
- Set `bookingUrl` to a real `http` or `https` booking page. When it is empty, the site uses a valid `salesEmail` as a `mailto:` destination.
- Set `privacyUrl` and `termsUrl` only after real legal pages exist. They are omitted from the footer until configured.
- The site does not render enquiry buttons if neither a valid booking URL nor sales email is configured. The contact section explains what configuration is required.

Do not put credentials, private API keys or other secrets in this client-side configuration.

## Replace product screenshots

Place owner-approved, anonymized product screenshots in `public/screenshots/`, then update the matching `src` and descriptive `alt` text in `src/data/screenshots.ts`. Current slots are:

- `dashboard.png` — club administration overview in the hero.
- `Member_Search.png` — member directory.
- `Attendance.png` — attendance register.
- `member-enrollment.png` — programme enrollment.
- `Grading_seat_arrangements.png` — grading layout.
- `Event_manage.png` — event management.

The image component keeps a stable aspect ratio and provides a labeled placeholder if an asset is missing. Do not use real member details without authorization.

## Update pricing and commercial details

Base plan amounts and plan copy live in `src/sections/PricingSection.tsx`. Keep the monthly rates, annual monthly equivalents and annual totals consistent. Annual totals are charged once per year; the toggle changes all displayed plan prices. The optional module prices are intentionally not published until approved; update the add-on copy in `src/sections/ModulesSection.tsx` only when the owner confirms the amounts and billing terms.

Before launch, confirm the product name and logo, production domain and canonical URL in `index.html`, sales/booking destination, screenshots, active-student definitions and limits, add-on pricing and annual treatment, tax and payment-processing details, support terms, and legal URLs. Do not publish unconfirmed terms or claims.
