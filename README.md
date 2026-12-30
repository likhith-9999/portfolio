# Likhith Reddy Chennareddy

[Live portfolio](https://likhith-reddy-chennareddy.vercel.app/) • [Next.js source](https://github.com/likhith-9999/portfolio/tree/main/src)

A personal portfolio covering full-stack engineering at WaveMaker, performance improvements and technical writing.

[Desktop · Light](docs/desktop-light.png) · [Desktop · Dark](docs/desktop-dark.png) · [Mobile · Light](docs/mobile-light.png) · [Mobile · Dark](docs/mobile-dark.png)

## Local development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a local production preview, stop the development server and run `npm run build` followed by `npm start`.

## Update content

- Edit the profile, jobs, results, writing summaries and skills in `src/content.ts`.
- Edit the award, education and About copy in `src/app/page.tsx`. Writing entries remain summaries until their full articles are published.
- Replace `public/likhith-reddy-chennareddy.pdf` only with a résumé intended for public distribution. Check hidden text and metadata for personal information.
- Adjust theme colours and layout in `src/app/globals.css`. The header uses the system colour preference until a visitor chooses a theme.

Next.js generates the page at build time. Only the menu and theme controls need browser interaction. Geist fonts ship with the application. The layout uses Tailwind CSS utilities and shared CSS rules. No analytics or external database is required.

## Checks and deployment

Run `npm run lint`, `npm run check` and `npm run build` before publishing. GitHub Actions repeats these checks on pushes and pull requests. Run `npm run format` to format the source.

Import the repository into Vercel as a Next.js project. By default, metadata and the sitemap use Vercel’s production hostname. For a custom domain or another host, set `SITE_URL` to the full public HTTPS origin before building. Without either setting the URL defaults to localhost.

The root `index.html` forwards the previous GitHub Pages address to Vercel. The original site is preserved on [backup/old-portfolio](https://github.com/likhith-9999/portfolio/tree/backup/old-portfolio).
