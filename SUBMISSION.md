# Swim club submission

## 1. Live link
https://swim-club-wine.vercel.app

## 2. Build prompt
Build a website for Splash Swim Club with Next.js (App Router). Parents should be able to:
1. See the club's seasons (Autumn, Winter, Spring, Summer camp) on the home page, each as a season card with dates, number of weeks, price and a badge for spots left ("Full" when none are left).
2. Click "Sign up" on a season card to open a sign-up page for that season, with the swimmer's first name, a group to pick (Starter, Splash, Stroke, Squad, with ages), the parent's name and email.
3. Press "Confirm sign-up" to reach a confirmation page that sums up what they booked.
Make the season card one reusable component (SeasonCard), so changing it once changes every card. Also make components for the spots badge, the progress steps and the header. Pool blue, friendly, works on a phone. When you're done, list every component you made, then run it on my laptop.

## 3. Why Next.js, and not one HTML file?
Next.js lets me build the site from reusable components and separate pages (seasons, sign-up, confirmation), so changing the SeasonCard once updates every season, and Vercel can deploy it straight to a real link.

## Components made
- `components/SeasonCard.js` – every season on the home page (change it once, all cards change)
- `components/SpotsBadge.js` – "12 spots" / "4 spots left" / "Full"
- `components/Steps.js` – the 1 · 2 · 3 progress bar
- `components/SignupForm.js` – the sign-up form
- `components/Confirmation.js` – the confirmation summary
- `components/Header.js` – the blue header with the logo
