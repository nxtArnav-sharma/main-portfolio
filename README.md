# Arnav Sharma

Backend and AI engineer. This portfolio brings together my work on AI assistants, desktop software, web applications and distributed databases.

[Visit the portfolio](https://arnavsharma-pi-orpin.vercel.app/) · [Browse all 11 projects](https://arnavsharma-pi-orpin.vercel.app/projects) · [GitHub profile](https://github.com/nxtArnav-sharma)

[![Arnav Sharma’s portfolio with a flock of birds circling the title](public/portfolio.jpg)](https://arnavsharma-pi-orpin.vercel.app/)

## Selected work

| Project | What it does | Built with |
| --- | --- | --- |
| [HourForge](https://github.com/nxtArnav-sharma/Hour-Forge) | Schedules Steam sessions and tracks breaks from the Windows tray | Electron, TypeScript |
| [SKYNET](https://github.com/nxtArnav-sharma/SKYNET-AI) | Turns voice commands into actions such as generating files | Python, language models |
| [TaskFlow](https://github.com/nxtArnav-sharma/Team-Task-Manager) | Organizes shared task boards with role-based permissions | Node.js, Prisma, PostgreSQL |
| [Productr](https://github.com/nxtArnav-sharma/Productr) | Manages a product catalog with publishing controls | React, MongoDB |
| [Discord Giveaway Bot](https://github.com/nxtArnav-sharma/DiscordGiveawayBot) | Restores active giveaway timers after a restart | Node.js, SQLite |

My [YugabyteDB fork](https://github.com/nxtArnav-sharma/yugabyte-db) includes work on avoiding unnecessary network calls during subtransaction rollback.

## How the site works

The homepage moves through four scenes as you scroll. A single Three.js canvas blends the cloud, moon, dawn and ice textures. Instanced bird models share geometry, and a vertex shader animates the wings. The text, links and gallery remain usable without WebGL.

- **Motion** — Pause the flock with the on-screen control. The site respects the system’s reduced-motion preference.
- **Sound** — Wind starts muted. Web Audio generates it locally when you turn it on.
- **Projects** — Swipe, use the arrow buttons or press the left and right keys while the gallery has focus. Optional playback advances every eight seconds.

## Run locally

Use Node.js 20.9 or newer and npm. No API keys or database are required.

```sh
git clone https://github.com/nxtArnav-sharma/main-portfolio.git
cd main-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the production build, run the following commands.

```sh
npm run lint
npm run build
npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the deployed origin when hosting on a different domain. The site uses it for social preview URLs.

## Editing guide

| Change | File |
| --- | --- |
| Introduction, open source and contact links | [app/page.tsx](app/page.tsx) |
| Project order, descriptions and links | [data/projects.ts](data/projects.ts) |
| Gallery interactions | [WorksSection.tsx](components/sections/WorksSection.tsx) |
| Bird animation and sky transitions | [sky.ts](components/three/sky.ts) |
| Navigation and wind audio | [Navbar.tsx](components/layout/Navbar.tsx) |
| Typography and layout | [globals.css](styles/globals.css) and [work.css](components/sections/work.css) |
| Browser tab icon | [SVG](app/icon.svg) and [ICO fallback](app/favicon.ico) |

The homepage shows the first five entries in the project array. The [projects page](app/projects/page.tsx) uses the full array. Add preview images to `public/` and reference each filename in the matching project entry.

## Credits

The visual direction and four sky textures come from the Northline Migration brief on MotionSites. Bird models come from [sky-creatures-models](https://github.com/MahumSamar/sky-creatures-models/tree/v1). Check the original creators’ terms before reusing third-party assets.

The counter adapts [React Bits Decrypted Text](https://reactbits.dev/text-animations/decrypted-text). Typography uses Exo 2 through Fontsource and icons come from [Lucide](https://lucide.dev/). The TaskFlow diagram uses [stack-diagram](https://github.com/caru-ini/stack-diagram), Devicon and SVGL. The [HourForge dashboard](https://github.com/nxtArnav-sharma/Hour-Forge/blob/HEAD/docs/preview/Dashboard.png) comes from its project documentation. The design review followed [Unslop by Damir Sokolovsky](https://heydamir.design/unslop).
