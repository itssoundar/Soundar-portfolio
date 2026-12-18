# Soundar's Portfolio: folder guide

Live site: https://soundar.design (hosted on Cloudflare Pages)

## Folders you may care about

| Folder | What's inside |
|---|---|
| `client/src/pages/` | Each page of the site (Home, Works, each case study). |
| `client/src/components/` | Reusable pieces: header, footer, drawer, video player, modals. |
| `client/src/index.css` | Global colours, fonts and styles. |
| `client/public/` | Images, videos and the resume PDF the site shows. Add new media here (optimised WebP / compressed MP4 first). |
| `client/index.html` | Page title, description and social-share preview tags. |
| `attached_assets/` | Images and notes used by the code. Don't move or rename. |
| `source-assets/` | Big original files. Kept on this Mac only, not published. |
| `_old-scripts/` | 70 one-off fix and test scripts from earlier work. Not used by the site. Safe to delete later. |

## Folders and files to leave alone
`server/`, `shared/`, `script/`, `node_modules/`, `dist/` (the built site, re-created on every build), and the config files in the top level (`package.json`, `vite.config.ts`, `tsconfig.json` and similar). Tools need these exactly where they are.

## Updating the site
1. Change the page or content.
2. Build: `npm run build`
3. Deploy to Cloudflare Pages: `wrangler pages deploy dist/public --project-name soundar-portfolio --branch main`
4. Push the code to GitHub.

(Pushing to GitHub alone does not update the live site.)
