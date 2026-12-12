# Arnav Sharma | Engineering portfolio

Next.js App Router, TypeScript and Three.js. Run `npm ci` then `npm run dev`. Use `npm run lint` and `npm run build` before shipping.

## Editing

- `app/page.tsx` holds the introduction, YugabyteDB pull request and contact links.
- `data/projects.ts` controls project details and display order. The homepage features the first five projects. The /projects page shows the full collection. Both use the same slideshow with arrow buttons, keyboard navigation, swipes and optional eight-second autoplay. Add local screenshots to `public`.
- `components/three/sky.ts` renders the four scenes on one WebGL2 canvas. The shader blends cloud, moon, dawn and snow textures using the measured section offsets. A single instanced mesh per model handles the flock. Motion pauses with the user control or reduced motion preference. Text and navigation work independently of the renderer.
- `components/layout/Navbar.tsx` handles section links, the full-screen menu and opt-in wind sound. No audio files or external APIs are required.
- Set `NEXT_PUBLIC_SITE_URL` to override the existing Vercel origin for social previews.
- Run `graphify update .` after changing code. The local project map and report live in `graphify-out/` and stay out of Git.

## Design and sources

Adapted from the supplied MotionSites Northline Migration brief. The portfolio uses native scroll and direct section links to keep projects accessible. MotionSites button feedback uses a 200 ms opacity transition. The [React Bits Decrypted Text](https://reactbits.dev/text-animations/decrypted-text) effect is simplified for the section counter. The review followed [Unslop by Damir Sokolovsky](https://heydamir.design/unslop).

- Sky, moon, dawn and ice textures from the four Higgs image URLs in the supplied brief, in that order. [Bird models](https://github.com/MahumSamar/sky-creatures-models/tree/v1) from the same brief. Confirm redistribution rights for these third-party assets before publishing.
- HourForge dashboard from [the project documentation](https://github.com/nxtArnav-sharma/Hour-Forge/blob/HEAD/docs/preview/Dashboard.png). Other project images from this repository.
- TaskFlow request diagram made with [stack-diagram](https://github.com/caru-ini/stack-diagram). Express logo from Devicon. Prisma and PostgreSQL logos from SVGL.
- Exo 2 via Fontsource. Interface icons by Lucide.
