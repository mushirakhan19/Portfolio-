# Mushira Khan — Product Manager Portfolio

Personal portfolio for **Mushira Khan**, Associate Product Manager focused on **D2C, B2C, B2B & AI Products**.

## Featured Projects

- **Jewellery** — D2C discovery, wishlist & purchase experience ([Live App](https://d2-c-jewellery-case-study.vercel.app/))
- **Stayscope** — B2C & B2B student accommodation discovery platform ([Live App](https://stayscope11.vercel.app/))
- **Scentaro** — D2C fragrance discovery & checkout flow ([Live App](https://d2c-app-7bcq.vercel.app/))
- **Job App** — End-to-end native Job Finding App across all states, featuring a subscription-based AI Interviewer module

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **Express** (`server.ts`) + **@google/genai** (Interactions API, `gemini-3.5-flash-lite`)
- **Lucide React** icons
- **Node test runner** (`tsx --test`)

## Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and set `GEMINI_API_KEY` to enable the live **AI Interviewer**, **AI Studio**, and **Scentaro AI Fragrance Studio** API demos (`/api/ai/*`).

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the full-stack Express + Vite server on port 3000 |
| `npm run start` | Run the production server (`node --import tsx server.ts`) |
| `npm run build` | Build the production frontend bundle to `dist/` |
| `npm run preview` | Preview the static production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm test` | Run unit tests in `src/utils/*.test.ts` |

## Deploying to Vercel

1. Push/sync this repository to GitHub.
2. Import the repository on Vercel (Framework preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Add **`GEMINI_API_KEY`** under **Project Settings → Environment Variables** so all live serverless endpoints (`/api/ai/*`) respond seamlessly.

## Editable Placeholders

- **Stayscope Figma Prototype URL**: Update `CAMPUSNEST_PROTOTYPE_LINK` in `src/data/caseStudies.ts` and set `isPlaceholder: false` when ready.

## Contact

- Email: `mushirakhan070@gmail.com`
- LinkedIn: [linkedin.com/in/mushirakhan](https://www.linkedin.com/in/mushirakhan/)
- GitHub: [github.com/mushirakhan19](https://github.com/mushirakhan19)
