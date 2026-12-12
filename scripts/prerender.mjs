import { mkdir, readFile, writeFile, mkdtemp, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import react from "@vitejs/plugin-react";

const output = "dist";
const temp = await mkdtemp(".sennexa-render-");
const base = process.env.FIGMA_PUBLIC_URL ? `${process.env.FIGMA_PUBLIC_URL}/` : "/";
const escape = (value) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );

try {
  await build({
    configFile: false,
    base,
    publicDir: false,
    plugins: [react()],
    build: { ssr: "src/prerender.tsx", outDir: temp },
  });
  const { business, pages, projectPages, render } = await import(
    pathToFileURL(resolve(temp, "prerender.js")).href
  );
  const template = await readFile(`${output}/index.html`, "utf8");
  const social = `${business.origin}/assets/sennexa-social.jpg`;
  const structured = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.name,
    slogan: business.slogan,
    url: business.origin,
    logo: `${business.origin}/assets/sennexa-lockup.webp`,
    email: business.email,
    foundingDate: String(business.founded),
    address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
    ...(business.whatsapp ? { telephone: business.whatsapp } : {}),
  };
  const publicPages = [...pages, ...projectPages];
  const entries = [
    ...publicPages,
    {
      path: "/404",
      title: `Page not found | ${business.name}`,
      description: "Find the right page on the Sennexa Technologies website.",
    },
  ];
  for (const { path, title, description } of entries) {
    const is404 = path === "/404";
    const address = `${business.origin}${path}`;
    const head = [
      `<meta name="description" content="${escape(description)}">`,
      `<meta name="robots" content="${is404 ? "noindex" : "index"}, follow">`,
      ...(!is404 ? [`<link rel="canonical" href="${address}">`] : []),
      `<meta property="og:title" content="${escape(title)}">`,
      `<meta property="og:description" content="${escape(description)}">`,
      `<meta property="og:url" content="${address}">`,
      `<meta property="og:image" content="${social}">`,
      '<meta name="twitter:card" content="summary_large_image">',
      ...(path === "/"
        ? [
            `<script type="application/ld+json">${JSON.stringify(structured).replaceAll("<", "\\u003c")}</script>`,
          ]
        : []),
    ].join("\n    ");
    const markup = await render(path, business.origin);
    const document = template
      .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(title)}</title>`)
      .replace(
        /\s*<meta (?:name="(?:description|twitter:[^"]+)"|property="og:(?:title|description|image)")[^>]*>/g,
        "",
      )
      .replace("<!-- sennexa:metadata -->", () => head)
      .replace("<!-- sennexa:markup -->", () => markup);
    const file = `${output}/${path === "/" ? "index" : path.slice(1)}.html`;
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, document);
  }
  const urls = publicPages
    .map(({ path }) => `  <url><loc>${business.origin}${path}</loc></url>`)
    .join("\n");
  await writeFile(
    `${output}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  await writeFile(
    `${output}/robots.txt`,
    `User-agent: *\nAllow: /\nSitemap: ${business.origin}/sitemap.xml\n`,
  );
  console.log(
    `Pre-rendered ${entries.length} HTML pages and generated sitemap.xml and robots.txt.`,
  );
} finally {
  await rm(temp, { recursive: true, force: true });
}
