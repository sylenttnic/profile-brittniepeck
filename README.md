# Profile site

A one-page profile site built with Next.js and Tailwind, exported as static files and hosted on GitHub Pages. It is a blank framework: everything specific to the person still needs filling in.

## Starting a new person's site

1. On the template repository's page, choose **Use this template > Create a new repository**, and name it for the person. If the button is missing, turn on **Template repository** in the template's Settings > General.
2. In the new repository, turn on publishing (see [Publishing](#publishing)). Its first deploy fails if it runs before this is done; that is harmless.
3. Fill in the site there. Leave the template blank.

## Filling it in

| What | Where |
| --- | --- |
| All text, links and section on/off switches | `content/site.ts` |
| Colors | `app/theme.css` |
| Fonts | `app/fonts.ts` |
| Portrait photo | Add to `public/images/`, then set `biography.photo` in `content/site.ts` |
| Resume | A full URL, or add a PDF to `public/` and set `hero.resumeUrl` to `/resume.pdf` |
| Browser tab icon | Replace `app/icon.svg` |

The components should not need editing. Resize photos before adding them (about 1200px wide), because they are served as is.

List what is still blank:

```bash
grep -rn "TODO" content app
```

The photo and tab icon are placeholders too, and are not in that list.

## Running it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. Run `npm run lint` and `npm run build` before publishing.

## Publishing

1. In the repository, open Settings > Pages and set Source to **GitHub Actions**. This is needed once.
2. Push to `main`. The workflow builds and publishes the site to `https://<account>.github.io/<repo>/`.

### Adding a custom domain

1. In Settings > Pages, enter the domain under Custom domain, and create the DNS records GitHub asks for.
2. In the Actions tab, run "Deploy to GitHub Pages" again. The links are built for the address in use, so the site needs this rebuild after the domain changes.

No `CNAME` file is needed.
