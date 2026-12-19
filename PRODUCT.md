# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary (now):** Recruiters, mentors, and reviewers evaluating PushKart as a portfolio and internship showcase (Sysslan IT Solutions Internship Program, 2026).
- **Primary (evolving):** Online shoppers browsing a multi-category catalog, filtering and sorting products, and managing a shopping cart across desktop and mobile devices.

## Product Purpose

PushKart is a modern e-commerce web storefront built to demonstrate strong frontend craftsmanship today while evolving into a real online store. Success means fast, intuitive product discovery, a reliable and clear cart/order-summary experience, and a responsive interface that works cleanly in both light and dark modes.

## Positioning

A lightweight, Next.js App Router e-commerce storefront with custom-crafted design, real-time filtering and cart state via React Context, fluid route transitions, and full light/dark mode support—built to scale from an interactive showcase into a live consumer store.

## Operating Context

- Run locally via Next.js (`npm run dev`, default `http://localhost:3000`).
- Evaluated both in desktop and mobile browsers, in light and dark themes.
- Uses static/local product data (`data/`) today; backend/payment integration for live sales is not yet implemented.

## Capabilities and Constraints

- **Confirmed features:** Product discovery with filtering (category, price range, stock status, ratings) and sorting; real-time shopping cart with dynamic order summary, promo code validation, and empty-cart illustration; dark/light mode toggle; route-level skeleton loading and transitions; global toast notifications.
- **Tech stack:** Next.js (App Router, `^16.2.6`), React (`^19.2.6`), React Context API (`CartContext`, `ThemeContext`), Google Material Symbols (Outlined), custom SVG illustrations.
- **Styling constraint:** Currently implemented in pure Vanilla CSS, with future work open to adding UI/CSS libraries.
- **Undecided / pending:** Backend, authentication, real inventory, and payment provider choices for evolving into a live store.

## Brand Commitments

- **Name:** PushKart
- **Attribution:** Developed during the Sysslan IT Solutions Internship Program (2026) — preserve in documentation/about context.
- **Theme support:** Keep both light mode and dark mode.

## Evidence on Hand

- `README.md` — Project overview, feature list, tech stack, and acknowledgements.
- `public/readme-banner.png` — Project banner image.
- `app/`, `components/`, `context/`, `data/`, `public/` — Working storefront implementation.
- **Not yet present:** Real customer testimonials, live sales benchmarks, or production payment/shipping integrations (do not fabricate).

## Product Principles

1. **Fast, effortless discovery:** Filtering, sorting, and browsing should feel immediate and scannable on any screen size.
2. **Clear shopping feedback:** Every cart mutation, promo code check, and form action should give unambiguous, timely confirmation.
3. **Showcase quality with production headroom:** Visual polish and interaction craft must serve real usability so the storefront can transition smoothly from demo to live store.
4. **First-class light and dark modes:** Both themes must remain coherent, readable, and accessible without reloading.

## Accessibility & Inclusion

- Responsive across desktop and mobile viewports.
- Supports light and dark themes; exact formal compliance target (e.g. WCAG AA) not yet specified.
