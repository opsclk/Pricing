# Aura · Spatial Pricing Page

## Overview

This document outlines the plan for creating a new pricing page for the Aura · Spatial application. The page will feature a Japandi-inspired design, emphasizing minimalism, warm colors, and clean typography. It will present three distinct pricing tiers in a responsive, side-by-side card layout.

## Design & Styling

*   **Aesthetic:** Japandi (Japanese minimalism + Scandinavian warmth)
*   **Color Palette:**
    *   Background: Warm Cream (`#F5F1EA`)
    *   Card Background: Darker Cream (`#EDE7DC`)
    *   Charcoal Text: `#2C2A26`
    *   Softer Charcoal Body Text: `#5B564E`
    *   Warm Oak Accent: `#B8946A`
    *   Muted Clay Label: `#A87F65`
    *   Stone Grey Divider: `#C7C0B5`
*   **Typography:**
    *   Headings/Prices: Italic Georgia Serif
    *   Body: System Sans-Serif
*   **Layout:** Generous whitespace, hairline dividers, no heavy borders or shadows. Fully responsive, with cards stacking on screens smaller than 768px.

## Features

*   **Wordmark:** "AURA · SPATIAL" in the top-left corner.
*   **Page Title:** "Pricing." with a subtitle.
*   **Billing Toggle:** A functional monthly/annual switch that adjusts prices (20% discount for annual).
*   **Pricing Tiers:** Three cards for "ATELIER" (Free), "STUDIO" (Pro), and "ATELIER+" (Enterprise).
*   **Card Details:** Each card will display the tier name, price, a brief description, a list of features, and a call-to-action button.
*   **Footnote:** A small informational note at the bottom of the page.
*   **Hover Effect:** A subtle "lift" effect on the cards when hovered.

## Implementation Plan

1.  **Create Component Files:**
    *   `src/components/PricingPage.tsx`: The main component for the pricing page.
    *   `src/components/PricingPage.css`: The stylesheet for the component.
2.  **HTML Structure:** Build the semantic HTML structure for the page, including the header, main content, and footer sections.
3.  **CSS Styling:** Implement the Japandi aesthetic using the specified color palette, fonts, and layout rules.
4.  **Responsiveness:** Use media queries to ensure the layout adapts seamlessly to different screen sizes, particularly for mobile devices.
5.  **React Logic:**
    *   Use `useState` to manage the state of the monthly/annual billing toggle.
    *   Implement the logic to calculate and display the discounted annual prices.
6.  **Integrate into App:** Import and render the `PricingPage` component within the main `App.tsx` file.
7.  **Testing:** Manually test the page for design consistency, responsiveness, and functional correctness.
