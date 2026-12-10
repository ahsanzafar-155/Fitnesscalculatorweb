# Project memory

## Product intent & audience

- Fitness calculator app with two tabs: **BMI** (weight + height inputs) and **Water Intake** (weight + exercise sessions per day).
- Layout requirement: form on one side (left), live calculations/results on the other (right); results update reactively as inputs change.
- Audience: general health-conscious users; quick, no-signup utility.

## Brand personality & voice

- Fitness-oriented, encouraging, plain-language tips (e.g., BMI category explanations).
- Friendly and approachable; results presented in accessible terms (liters + glasses, categories rather than raw numbers alone).

## Visual design & UX direction

- Two-column layout: input form left, results panel right (per user request); each tab panel owns its form, right column renders the live result.
- BMI tab: metric/imperial unit switch, BMI score, category (underweight/normal/overweight/obese), color-coded gauge, plain-language tip.
- Water tab: weight + stepper (−/+ buttons) for exercise sessions; animated glass filling visualization; target in liters and glasses; breakdown showing weight-based vs exercise-based contribution (35 ml/kg + 500 ml per session).
- Clean fitness-style theme; state lives in the app root so calculations aren't duplicated across panels.

## Decisions, constraints & rationale

- React + TypeScript with Vite; `.tsx` files throughout.
- No persistence — live in-memory state only (calculator use case).
- Calculation logic shared at app level (e.g., water calc) to avoid duplicated formulas between panels.
- Results intentionally kept out of the left form panels to avoid duplication; right column is the single place results render.
- Build and type-check pass as of last turn.

## Open questions & assumptions

- Assumed no history/log of past calculations is needed.
- Water formula (35 ml/kg + 500 ml/session) and BMI category thresholds are standard defaults — user hasn't confirmed custom values.
- Unit preference default (metric vs imperial) not specified; metric/imperial switch currently applies to BMI tab.