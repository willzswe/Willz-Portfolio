# Atabisa Williams · Portfolio

I'm [Atabisa Williams](https://iamwillz.vercel.app/), a frontend software engineer and graphic designer based in Kumasi, Ghana. Explore my [web projects](https://iamwillz.vercel.app/projects/), [graphic design case studies](https://iamwillz.vercel.app/design/) and [blog](https://iamwillz.vercel.app/blog/).

I built this static portfolio with Tailwind CSS 4 and vanilla JavaScript. The homepage features up to three web projects.

## Development

Use Node.js 20 or newer. From the repository root, run

```sh
npm ci
npm run dev
```

Open [the local preview](http://127.0.0.1:5173/). The development server watches the templates, JavaScript and styles. Refresh your browser after the rebuild completes. Set the `PORT` environment variable to change the port.

## Editing

| File | Content |
| --- | --- |
| `src/home.html` | Main navigation, introduction, about section and featured work layout |
| `src/projects.mjs` | Case study text, dates, tools and links. The first three entries appear on the homepage. |
| `src/build.mjs` | Skills, education, certification, work and leadership records, testimonials and shared page rendering |
| `src/experience.html`, `src/contact.html`, `src/footer.html` | Social links, contact information, FAQs and email draft form |
| `src/layout.html`, `src/icons.mjs` | Document metadata, fonts, theme initialization and SVG icons |
| `src/seo.mjs` | Production URL, social profiles, canonical links, sharing previews, structured data and sitemap |
| `src/input.css`, `style.css` | Tailwind configuration, component styles, cover crops and motion |
| `script.js` | Theme persistence, navigation, dialogs, reviews and image zoom |
| `assets/images/` | Optimized WebP photos and project images |
| `src/github.html`, `src/github.css`, `github.js` | GitHub profile, recent repositories and interactive contribution calendar |
| `src/explore.html` | Graphic Designer, Hire Me and Blog cards directly after Projects on the homepage |
| `src/designs.json` | Graphic design case studies, gallery order, artwork titles and dimensions |
| `src/design.mjs`, `src/design.css`, `design.js` | Design gallery and case study templates, styles, filters and artwork viewer |
| `src/playground.mjs`, `src/playground.css`, `playground.js` | The design page launcher and interactive wall at `/design/playground/`. The build collects artwork and case study links from `src/designs.json`. |
| `src/posts.mjs`, `src/blog.mjs` | Blog entries, article pages and blog index |
| `src/page-header.mjs` | Shared author link, back button and theme switch on design and blog pages |
| `assets/fonts/` | Poppins and its SIL Open Font License |

Use lowercase hyphenated project slugs. Set `screenshot` to a filename in `assets/images/` to use one image for the card and the full preview. For a long screenshot, set `fullPage` to its original `{ width, height }` in pixels. The card shows the top of the site and the viewer scrolls through the full screenshot. Projects with a two-panel presentation use 800px and 2200px WebP files named after the slug. The cover styles in `style.css` frame the first panel. Omit `demo` to hide the Live site link. Each project's GitHub button opens a note with an email link to request the repository.

The current CV is `assets/Williams Atabisa CV.pdf`. The LinkedIn profile is the one printed on that CV. The dates for Collins Plumbing Services and Personal Portfolio reflect their redesigns. Other project dates use the month the public repository was created.

## Search and sharing

Run `npm run build` followed by `npm run check:seo` after editing the site. The build writes `robots.txt` and `sitemap.xml` to the project root and `public/`. The check follows links from the homepage and checks page titles, descriptions, canonical URLs, sharing images, JSON-LD and sitemap coverage.

The canonical site is `https://iamwillz.vercel.app/`. If the domain changes, update `siteUrl` in `src/seo.mjs`, the portfolio demo link in `src/projects.mjs` and the links in this README, then rebuild. The redirects in `vercel.json` send duplicate page addresses to the same trailing-slash URLs used by the [sitemap](https://iamwillz.vercel.app/sitemap.xml).

Keep the Google verification tag in the homepage head after verification. In [Search Console](https://search.google.com/search-console), use the URL-prefix property `https://iamwillz.vercel.app/`, submit `sitemap.xml` and inspect the homepage. To track branded searches, filter the Performance report by the queries `Atabisa Williams` and `Williams Atabisa`.

### IndexNow

After deployment, preview the list of changed pages with `npm run indexnow -- / /projects/ /projects/kwaku-woods-photography/`. Append `--submit` to notify participating search engines once those pages are live. Use `--all` in place of individual paths only when the entire site has changed. Builds and visits never trigger submissions.

The submission script checks the live sitemap and ownership file before sending. Keep the local `.indexnow-key` out of Git. Vercel serves the proof at the standard root-level key URL. Only its SHA-256 fingerprint is stored in `api/indexnow.mjs`. If the key is lost, generate a new 32-character lowercase hexadecimal key, update the fingerprint and redeploy before submitting. A successful submission confirms receipt and cannot guarantee indexing.

Use `seoDescription` for web projects, `summary` for design studies and `description` for blog posts. Each detail page uses its project preview, selected artwork or cover photo when shared. Blog dates accept `YYYY-MM` or `YYYY-MM-DD`.

## GitHub activity

The section at `#github` sits above the shared Explore cards. The development server and Vercel serve `/api/github` with an hourly cache. The endpoint uses the public GitHub API for profile and repository statistics and reads daily counts from the public contribution calendar. No token is required. Stars and the five most recently pushed repositories exclude forks.

Pages with the GitHub section embed a snapshot from `src/github.json` for offline use or when GitHub is unavailable. Run `npm run github:refresh` to update the snapshot and rebuild, especially before deploying to a static-only host. To enable the live updates on Vercel, deploy the repository with its `api/` folder.

## Explore cards

The cards at `#explore` link to the [design gallery](design/index.html), the message form in `src/footer.html` and the [blog](blog/index.html).

The homepage Blog card opens `/blog/`. Each entry in `src/posts.mjs` gets a horizontal preview card. Select anywhere on the card to open the article, which shows the title and photos above the text.

Every article ends with an “All posts” link. With two or more entries, “Next post” follows the listing order and wraps from the last post to the first.

To add a blog post, prepend an entry to `src/posts.mjs` with a unique lowercase hyphenated slug and the blog publication date. Paste plain text into `content`. The page preserves line breaks and separates paragraphs at blank lines. Posts that exceed 10 lines show a “See more” button. Store the cover and any additional photos in `assets/images/` and include each filename, width, height and alt text in the entry. The build calculates the reading time and generates the blog index and a page at `/blog/<slug>/`.

Each entry in `src/designs.json` generates a page at `/design/<slug>/`. Store each group in `assets/images/design/<slug>/` with a full-size WebP and its preview, for example `01.webp` and `01-sm.webp`. Set `cover` to the full-size filename of the first design to show. The build checks that every image and preview exists. The viewer supports arrow keys, click to zoom and Escape to close.

The card images are local WebP copies of three Unsplash photos of [colour swatches](https://images.unsplash.com/photo-1561070791-2526d30994b5), [a team at work](https://images.unsplash.com/photo-1521737711867-e3b97375f902) and [a writing desk](https://images.unsplash.com/photo-1499750310107-5fef28a66643).

## Build and deployment

Run `npm run build` to generate HTML pages and minified CSS. The root `index.html`, pages in `projects/`, `design/` and `blog/`, and `dist/output.css` are generated files. Edit the sources above and rebuild to keep changes.

The `public/` folder contains the complete static site for hosting. Page navigation uses relative links and requires no server-side runtime. The generated root `index.html` can also be opened directly for a local preview.

Hire Me, Let's Discuss and Send a message open the same contact form. The enquiry type sets a suggested subject, a writing prompt and a personalised opening. Visitors can edit the subject, preview the message and open a draft addressed to Atabisa in their email app. They can also copy the message from the preview. The site does not collect submissions. The WhatsApp link opens a conversation with the portfolio’s contact number.
