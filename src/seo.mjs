// Keep canonical URLs stable on local and preview builds.
export const siteUrl = "https://iamwillz.vercel.app/";
// Public Search Console proof of ownership. Keep it after Google verifies the site.
export const googleSiteVerification = "cfmk5jUzTkiOoB2Ce8VwCoxA3fxap8FpjSyVnhZ3fq4";
export const profiles = {
  linkedinUrl: "https://www.linkedin.com/in/williams-atabisa",
  instagramUrl: "https://www.instagram.com/iamwillz_/",
  xUrl: "https://x.com/_iamwillz",
  githubUrl: "https://github.com/willzswe"
};
export const author = "Atabisa Williams";
export const bio = `${author} is a frontend software engineer and graphic designer in Kumasi, Ghana.`;
const absolute = path => new URL(path, siteUrl).href;
const escape = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function structuredData(page, pages) {
  const url = absolute(page.dir);
  const person = {
    "@type": "Person", "@id": absolute("#person"), name: author, url: siteUrl,
    alternateName: "Williams Atabisa",
    description: bio, image: absolute("assets/images/portrait.webp"),
    jobTitle: ["Frontend Software Engineer", "Graphic Designer"],
    homeLocation: { "@type": "Place", name: "Kumasi, Ghana" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Energy and Natural Resources" },
    sameAs: Object.values(profiles),
    mainEntityOfPage: { "@id": absolute("#webpage") }
  };
  const site = {
    "@type": "WebSite", "@id": absolute("#website"), name: author, url: siteUrl,
    publisher: { "@id": person["@id"] }
  };
  const webPage = {
    "@type": "WebPage", "@id": url + "#webpage", url, name: page.title,
    description: page.summary, inLanguage: "en", isPartOf: { "@id": site["@id"] },
    image: absolute(page.images[0].src), author: { "@id": person["@id"] }
  };

  if (!page.dir) {
    webPage["@type"] = "ProfilePage";
    webPage.mainEntity = { "@id": person["@id"] };
  } else {
    const parent = pages.find(p => p.collection && p !== page && page.dir.startsWith(p.dir));
    const trail = [{ title: "Home", dir: "" }, parent, page].filter(Boolean);
    webPage.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: trail.map((p, index) => ({
        "@type": "ListItem", position: index + 1, name: p.title, item: absolute(p.dir)
      }))
    };
    if (page.collection) {
      webPage["@type"] = "CollectionPage";
      const items = pages.filter(p => p !== page && p.dir.startsWith(page.dir));
      webPage.mainEntity = {
        "@type": "ItemList",
        itemListElement: items.map((p, index) => ({
          "@type": "ListItem", position: index + 1, name: p.title, url: absolute(p.dir)
        }))
      };
    } else {
      webPage.mainEntity = {
        "@type": page.post ? "BlogPosting" : "CreativeWork",
        "@id": url + "#work", url, name: page.title, description: page.summary,
        mainEntityOfPage: { "@id": webPage["@id"] },
        author: { "@id": person["@id"] }, image: page.images.map(image => absolute(image.src))
      };
      if (page.post) {
        Object.assign(webPage.mainEntity, {
          headline: page.title, datePublished: page.post.date, articleSection: page.post.category
        });
      }
    }
  }
  return { "@context": "https://schema.org", "@graph": [person, site, webPage] };
}

export function pageHead(page, pages) {
  const verification = page.dir ? "" : `\n  <meta name="google-site-verification" content="${googleSiteVerification}" />`;
  const title = escape(page.dir ? `${page.tabTitle || page.title} | ${author}` : page.title);
  const summary = escape(page.summary);
  const url = escape(absolute(page.dir));
  const cover = page.images[0];
  const image = escape(absolute(cover.src));
  const imageDetails = ["type", "width", "height"]
    .filter(key => cover[key])
    .map(key => `\n  <meta property="og:image:${key}" content="${escape(String(cover[key]))}">`)
    .join("");
  const alt = escape(cover.alt);
  const data = JSON.stringify(structuredData(page, pages)).replaceAll("<", "\\u003c");
  return `<title>${title}</title>
  <meta name="description" content="${summary}">
  <meta name="author" content="${author}">${verification}
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
  <link rel="author" href="${siteUrl}">
  <meta property="og:type" content="${page.post ? "article" : "website"}">
  <meta property="og:site_name" content="${author}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${summary}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">${imageDetails}
  <meta property="og:image:alt" content="${alt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:creator" content="@${profiles.xUrl.split("/").pop()}">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${summary}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${alt}">
  <script type="application/ld+json">${data}</script>`;
}

export function crawlFiles(pages) {
  const urls = pages.map(page => {
    const images = page.images.map(image =>
      `    <image:image><image:loc>${escape(absolute(image.src))}</image:loc></image:image>`
    ).join("\n");
    return `  <url>
    <loc>${escape(absolute(page.dir))}</loc>
${images}
  </url>`;
  });
  return {
    "robots.txt": `User-agent: *\nAllow: /\n\nSitemap: ${absolute("sitemap.xml")}\n`,
    "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>\n`
  };
}
