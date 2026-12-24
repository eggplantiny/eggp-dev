import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

// Exercise the production HTML, not just source templates. Run after pnpm build.
const output = path.resolve("dist/client");
const readPage = (route) =>
  readFile(path.join(output, route, "index.html"), "utf8");
const home = await readPage("");
const projects = await readPage("projects");
const novel = await readPage("30months");
const englishHome = await readPage("en");
const englishProjects = await readPage("en/projects");
const englishFiction = await readPage("en/fiction");
const contentFiles = (await readdir("public/30months/content")).filter((file) =>
  /^(part-\d{2}|epilogue)\.json$/.test(file),
);
const published = await Promise.all(
  contentFiles.map(async (file) =>
    JSON.parse(
      await readFile(path.join("public/30months/content", file), "utf8"),
    ),
  ),
);

test("essays lead the home, with both languages and a quiet footer slogan", () => {
  assert.match(home, /a place where i make/);
  for (const href of [
    "https://github.com/eggp-dev",
    "/projects/",
    "/30months/",
    "/essays/ko/compiling-a-novel/",
    "/essays/en/compiling-a-novel/",
    "/essays/ko/superintelligence-in-my-hands/",
    "/essays/en/superintelligence-in-my-hands/",
  ]) {
    assert.ok(
      home.includes(`href="${href}"`),
      `missing workshop destination: ${href}`,
    );
  }
  assert.equal((home.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.match(home, /<html[^>]+lang="ko"/);
  assert.match(home, /id="main-content"/);
  assert.match(home, /id="essays"/);
  assert.match(home, /<h1[^>]*>Essays<\/h1>/);
  assert.ok(!home.includes("https://conn.eggp.dev"));
  assert.ok(!home.includes("workshop-works"));
  assert.ok(
    home.indexOf('class="writing-list"') < home.indexOf("a place where i make"),
  );
  const main = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main && !main.includes("<img"));
});

test("projects have their own indexable page and real product destinations", () => {
  assert.equal((projects.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.match(projects, /<h1[^>]*>Projects<\/h1>/);
  for (const href of [
    "https://conn.eggp.dev/ko/",
    "https://github.com/eggp-dev/conn",
  ]) {
    assert.ok(projects.includes(`href="${href}"`));
  }
  assert.ok(projects.includes('src="/projects/conn-handoff.png"'));
  const schemaText = projects.match(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
  )?.[1];
  const schema = JSON.parse(schemaText);
  assert.equal(schema["@type"], "CollectionPage");
  assert.equal(schema.url, "https://eggp.dev/projects/");
});

test("ordered page tabs identify the active section, including both essay languages", async () => {
  for (const [html, currentHref, currentValue] of [
    [home, "/", "page"],
    [projects, "/projects/", "page"],
    [novel, "/30months/", "page"],
    [await readPage("essays/ko/compiling-a-novel"), "/", "location"],
    [await readPage("essays/en/compiling-a-novel"), "/en/", "location"],
    [englishHome, "/en/", "page"],
    [englishProjects, "/en/projects/", "page"],
    [englishFiction, "/en/fiction/", "page"],
  ]) {
    const nav = html.match(
      /<nav\b[^>]*class="site-nav"[^>]*>([\s\S]*?)<\/nav>/,
    )?.[1];
    assert.ok(nav, "shared page navigation must be rendered on the server");
    const links = [...nav.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];
    assert.deepEqual(
      links.map((link) => link[2].trim()),
      ["Essays", "Projects", "Fiction"],
    );
    assert.deepEqual(
      links.map((link) => link[1].match(/href="([^"]+)"/)[1]),
      html.includes('lang="en" data-theme=') ||
        html.includes('<html lang="en">')
        ? ["/en/", "/en/projects/", "/en/fiction/"]
        : ["/", "/projects/", "/30months/"],
    );
    const active = links.filter((link) => link[1].includes("aria-current="));
    assert.equal(active.length, 1);
    assert.ok(active[0][1].includes(`href="${currentHref}"`));
    assert.ok(active[0][1].includes(`aria-current="${currentValue}"`));
  }
});

test("novel introduction and contents describe exactly the published release", () => {
  assert.equal((novel.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.match(novel, /<h1>30개월<\/h1>/);
  assert.match(novel, /id="contents"/);
  assert.match(novel, /id="notice"/);
  assert.match(novel, /처음부터 읽기/);
  const schemaText = novel.match(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
  )?.[1];
  const schema = JSON.parse(schemaText);
  assert.equal(schema["@type"], "CreativeWorkSeries");
  assert.equal(schema.hasPart.length, published.length);
  for (const document of published) {
    const route = `/30months/part/${document.part}/`;
    assert.ok(novel.includes(`href="${route}"`), `missing part: ${route}`);
    assert.ok(
      schema.hasPart.some((part) => part.url === `https://eggp.dev${route}`),
    );
  }
  const complete =
    published.length === 31 &&
    published.some((document) => document.part === "epilogue");
  assert.equal(novel.includes("완결"), complete);
});

test("every published reader retains its URL and returns directly to the contents", async () => {
  for (const document of published) {
    const html = await readPage(`30months/part/${document.part}`);
    assert.ok(html.includes('href="/30months/#contents"'));
    assert.ok(html.includes('href="/30months/#notice"'));
    assert.ok(
      html
        .replace(/<!--[\s\S]*?-->/g, "")
        .includes(`자료 ${document.range.from} – ${document.range.to}`),
    );
  }
});

test("every part has an English edition that links back to its original", async () => {
  for (const document of published) {
    const route = `30months/part/${document.part}`;
    const korean = await readPage(route);
    const english = await readPage(`en/${route}`);
    assert.match(english, /<html[^>]+lang="en"/);
    assert.ok(english.includes('href="/en/fiction/#contents"'));
    assert.ok(english.includes('href="/en/fiction/#notice"'));
    assert.ok(english.includes(`href="/${route}/"`));
    assert.ok(korean.includes(`href="/en/${route}/"`));
    for (const html of [korean, english]) {
      assert.ok(html.includes(`hreflang="ko" href="https://eggp.dev/${route}/"`));
      assert.ok(
        html.includes(`hreflang="en" href="https://eggp.dev/en/${route}/"`),
      );
    }
    const main = english.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main && !/[\uac00-\ud7a3]/.test(main), `Korean left in ${route}`);
  }
});

test("the trimmed English part address leads to the English contents", async () => {
  assert.match(await readPage("en/30months"), /url=\/en\/fiction\//);
});

test("GA Arguments queue, Vercel analytics, canonical URLs, and indexability survive", async () => {
  const routes = [
    "",
    "projects",
    "30months",
    "en",
    "en/projects",
    "en/fiction",
    ...published.map((document) => `30months/part/${document.part}`),
    ...published.map((document) => `en/30months/part/${document.part}`),
    "essays/ko/compiling-a-novel",
    "essays/en/compiling-a-novel",
    "essays/ko/superintelligence-in-my-hands",
    "essays/en/superintelligence-in-my-hands",
  ];
  for (const route of routes) {
    const html = await readPage(route);
    assert.match(html, /dataLayer\.push\(arguments\)/, `GA queue: ${route}`);
    assert.ok(!html.includes("function gtag(...args)"));
    assert.match(html, /G-3H720QHEJS/);
    assert.match(html, /_vercel\/insights\/script\.js/);
    assert.ok(
      html.includes(
        `rel="canonical" href="https://eggp.dev/${route ? `${route}/` : ""}"`,
      ),
    );
    assert.ok(!html.includes("noindex"));
  }
});

test("landing links, fragments, and preview image resolve in the built site", async () => {
  for (const [route, html] of [
    ["/", home],
    ["/projects/", projects],
    ["/30months/", novel],
    ["/en/", englishHome],
    ["/en/projects/", englishProjects],
    ["/en/fiction/", englishFiction],
  ]) {
    for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
      const url = new URL(match[1], `https://eggp.dev${route}`);
      if (url.origin !== "https://eggp.dev") continue;
      if (url.pathname.endsWith(".xml")) {
        assert.ok((await stat(path.join(output, url.pathname))).isFile());
        continue;
      }
      const target = await readPage(url.pathname);
      if (url.hash)
        assert.ok(
          target.includes(`id="${url.hash.slice(1)}"`),
          `broken fragment ${url.href}`,
        );
    }
  }
  assert.ok(
    (await stat(path.join(output, "projects/conn-handoff.png"))).size > 1000,
  );
  // Guard against silently reintroducing the old one-pixel social placeholder.
  for (const html of [home, projects, novel])
    assert.ok(!html.includes("og-default.png"));
  const icon = await readFile(path.join(output, "icon.png"));
  assert.ok(icon.readUInt32BE(16) >= 200 && icon.readUInt32BE(20) >= 200);
});

test("every bilingual page switches to its exact counterpart with reciprocal SEO alternates", async () => {
  for (const [koRoute, enRoute] of [
    ["", "en"],
    ["projects", "en/projects"],
    ["30months", "en/fiction"],
    ["essays/ko/compiling-a-novel", "essays/en/compiling-a-novel"],
    [
      "essays/ko/superintelligence-in-my-hands",
      "essays/en/superintelligence-in-my-hands",
    ],
  ]) {
    const hrefs = [koRoute, enRoute].map(
      (route) => `/${route ? `${route}/` : ""}`,
    );
    for (const [index, route] of [koRoute, enRoute].entries()) {
      const html = await readPage(route);
      const locale = index === 0 ? "ko" : "en";
      assert.match(html, new RegExp(`<html[^>]+lang="${locale}"`));
      const languageNav = html.match(
        /<nav\b[^>]*class="language-switch"[^>]*>([\s\S]*?)<\/nav>/,
      )?.[1];
      assert.ok(languageNav, `global language switch: ${route}`);
      for (const [versionIndex, version] of ["ko", "en"].entries()) {
        assert.ok(languageNav.includes(`href="${hrefs[versionIndex]}"`));
        assert.ok(
          html.includes(
            `hreflang="${version}" href="https://eggp.dev${hrefs[versionIndex]}"`,
          ),
        );
      }
      const active = [...languageNav.matchAll(/<a\b([^>]*)>/g)].filter(
        (match) => match[1].includes('aria-current="page"'),
      );
      assert.equal(active.length, 1);
      assert.ok(active[0][1].includes(`href="${hrefs[index]}"`));
      assert.ok(
        html.includes(
          `property="og:locale" content="${locale === "ko" ? "ko_KR" : "en_US"}"`,
        ),
      );
    }
  }
});

test("English pages render actual English content and keep readers in their locale", async () => {
  assert.match(englishHome, /Thinking and writing about AI/);
  assert.match(englishHome, /Compiling a Novel/);
  assert.match(englishHome, /Superintelligence in My Hands/);
  assert.ok(!englishHome.includes("AI, 소프트웨어, 창작에 관해"));
  assert.match(englishProjects, /A terminal you share with AI agents/);
  assert.ok(englishProjects.includes('href="https://conn.eggp.dev/"'));
  assert.match(englishFiction, /English edition/);
  assert.match(englishFiction, /Start reading/);
  assert.match(englishFiction, /<h1>30 Months<\/h1>/);
  for (const document of published)
    assert.ok(
      englishFiction.includes(`href="/en/30months/part/${document.part}/"`),
    );
  const essay = await readPage("essays/en/compiling-a-novel");
  assert.ok(essay.includes('href="/en/#essays"'));
  assert.ok(!essay.includes('href="/#essays"'));
});

test("native page motion and reduced-motion protection ship to both layouts", async () => {
  for (const html of [
    home,
    englishHome,
    projects,
    englishProjects,
    novel,
    englishFiction,
  ]) {
    const stylesheets = [
      ...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g),
    ]
      .map((match) => match[1])
      .filter((href) => href.startsWith("/_astro/"));
    const css =
      [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)]
        .map((match) => match[1])
        .join("\n") +
      (
        await Promise.all(
          stylesheets.map((href) => readFile(path.join(output, href), "utf8")),
        )
      ).join("\n");
    assert.match(css, /@view-transition\s*\{\s*navigation:\s*auto/);
    assert.match(css, /view-transition-name:\s*language-indicator/);
    assert.match(css, /content-in/);
    assert.match(css, /prefers-reduced-motion:\s*reduce/);
    assert.match(css, /navigation:\s*none/);
    assert.ok(
      !css.includes("view-transition-name:site-navigation"),
      "navigation must remain interactive during transitions",
    );
    assert.ok(
      !html.includes("astro-view-transitions-enabled"),
      "native navigation must retain per-document GA semantics",
    );
  }
});

test("all localized landing pages are discoverable in the sitemap", async () => {
  const sitemap = await readFile(path.join(output, "sitemap-0.xml"), "utf8");
  for (const route of [
    "/",
    "/en/",
    "/projects/",
    "/en/projects/",
    "/30months/",
    "/en/fiction/",
  ]) {
    assert.ok(sitemap.includes(`<loc>https://eggp.dev${route}</loc>`));
  }
});

test("essay RSS is discoverable, locale-specific, and links to live essay routes", async () => {
  for (const [locale, listing, html] of [
    ["ko", "/", home],
    ["en", "/en/", englishHome],
  ]) {
    const feed = `/rss/${locale}.xml`;
    assert.ok(html.includes(`type="application/rss+xml"`));
    assert.ok(html.includes(`href="https://eggp.dev${feed}"`));
    assert.ok(html.includes(`href="${feed}"`));
    const xml = await readFile(path.join(output, feed), "utf8");
    assert.ok(xml.includes(`<language>${locale}</language>`));
    assert.ok(xml.includes(`<link>https://eggp.dev${listing}</link>`));
    assert.ok(
      xml.includes(`<atom:link href="https://eggp.dev${feed}" rel="self"`),
    );
    const items = [...xml.matchAll(/<item>(.*?)<\/item>/g)].map(
      (entry) => entry[1],
    );
    assert.ok(items.length >= 4);
    let lastDate = Infinity;
    for (const item of items) {
      const itemLink = new URL(item.match(/<link>([^<]+)<\/link>/)?.[1]);
      assert.equal(itemLink.origin, "https://eggp.dev");
      assert.ok(itemLink.pathname.startsWith(`/essays/${locale}/`));
      assert.ok(await readPage(itemLink.pathname));
      const date = Date.parse(item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1]);
      assert.ok(date <= lastDate, "newest essay comes first");
      lastDate = date;
    }
  }
});

test("essay snippets exclude boilerplate and sharing loads the matching custom PNG", async () => {
  const slugs = [
    "compiling-a-novel",
    "superintelligence-in-my-hands",
    "the-world-after-superintelligence",
    "why-the-us-struggles-to-slow-ai",
  ];
  for (const slug of slugs) {
    const coverPath = `/og/essays/${slug}.png`;
    const coverUrl = `https://eggp.dev${coverPath}`;
    const png = await readFile(path.join(output, coverPath));
    assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a");
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 627);
    for (const locale of ["ko", "en"]) {
      const html = await readPage(`essays/${locale}/${slug}`);
      assert.match(html, /<div[^>]*site-header__inner[^>]*data-nosnippet/);
      assert.match(html, /<div[^>]*site-footer__inner[^>]*data-nosnippet/);
      assert.ok(html.includes(`property="og:image" content="${coverUrl}"`));
      assert.ok(html.includes(`name="twitter:image" content="${coverUrl}"`));
      assert.ok(
        html.includes('name="twitter:card" content="summary_large_image"'),
      );
      if (slug === "why-the-us-struggles-to-slow-ai") {
        const description = html.match(
          /name="description" content="([^"]+)"/,
        )?.[1];
        assert.ok(
          description?.includes(
            locale === "ko" ? "AI 투자와 부채" : "AI investment, debt",
          ),
        );
      }
    }
  }
});

test("the bilingual policy essay has readable, named HTML figures", async () => {
  for (const lang of ["ko", "en"]) {
    const html = await readPage(
      `essays/${lang}/why-the-us-struggles-to-slow-ai`,
    );
    for (const name of ["investment", "flywheels"]) {
      const plate = html.match(
        new RegExp(`<figure[^>]*essay-plate--${name}[^>]*>[\\s\\S]+?</figure>`),
      )?.[0];
      assert.ok(plate, `missing ${lang} ${name} plate`);
      const label = plate.match(/aria-labelledby="([^"]+)"/)?.[1];
      assert.ok(label && plate.includes(`id="${label}"`));
      assert.match(plate, /<figcaption\b/);
      assert.doesNotMatch(plate, /<img\b/);
      if (name === "investment") {
        for (const uri of [
          "home.treasury.gov/news/press-releases/sb0676/",
          "bankofengland.co.uk/financial-stability-report/2026/november-2026",
          "bea.gov/news/2026/gdp-second-estimate-and-corporate-profits-3rd-quarter-2026",
        ]) {
          assert.ok(plate.includes(uri), `missing figure source: ${uri}`);
        }
        assert.match(plate, /30%/);
      } else {
        assert.match(plate, /essay-plate__loop--hypothesis/);
        assert.match(plate, /essay-plate__alternative/);
        assert.match(
          plate,
          /class="essay-plate__wheel essay-plate__wheel--tech"/,
        );
        assert.match(
          plate,
          /class="essay-plate__wheel essay-plate__wheel--policy"/,
        );
        assert.equal(
          (plate.match(/marker-end="url\(#flywheel-arrow-tech\)"/g) ?? [])
            .length,
          3,
        );
        assert.match(plate, /href="#technical-flywheel"/);

        assert.match(plate, lang === "ko" ? /가설/ : /hypothes[ie]s/i);
      }
    }
    assert.doesNotMatch(html, /brakes-(ko|en)[^"]*\.svg/);
  }
});

test("remaining essay visuals keep labels, data, and the original MEL evidence", async () => {
  const original =
    "/essays/media/superintelligence-in-my-hands/mel-dependency-graph-original.png";
  const screenshot = await readFile(path.join(output, original));
  assert.deepEqual(
    screenshot,
    await readFile("src/content/essays/ko/mel-dependency-graph.png"),
  );

  for (const lang of ["ko", "en"]) {
    const get = (slug) => readPage(`essays/${lang}/${slug}`);
    const policy = await get("why-the-us-struggles-to-slow-ai");
    assert.match(policy, /<table\b/);
    for (const id of ["brakes-figure", "plans-table", "three-clocks"]) {
      assert.ok(policy.includes(`id="${id}"`), `missing ${id}`);
    }
    assert.match(policy, /scope="row"/);
    assert.match(policy, /scope="col"/);
    assert.match(policy, /essay-brake-track/);
    assert.match(policy, /essay-clocks/);

    for (const plan of ["A", "B", "C", "D", "S"]) {
      assert.ok(policy.includes(`Plan ${plan}`));
    }
    const future = await get("the-world-after-superintelligence");
    const research = future.match(
      /<figure\b[^>]*id="research-loop-figure"[^>]*>[\s\S]+?<\/figure>/,
    )?.[0];
    assert.ok(research);
    assert.match(research, /essay-research-loop__edge--return/);
    assert.match(research, /migrating-api-to-rust#verification-loops/);
    const motors = future.match(
      /<figure\b[^>]*id="motor-paths-figure"[^>]*>[\s\S]+?<\/figure>/,
    )?.[0];
    assert.ok(motors);
    for (const value of [60, 91, 94])
      assert.match(motors, new RegExp(`>${value}%<`));
    assert.match(motors, /www\.iea\.org\/reports\/rare-earth-elements/);
    assert.match(motors, /renaultgroup\.com/);
    assert.doesNotMatch(
      future,
      /(?:magnet-paths|research-loop)-(?:ko|en)\.svg/,
    );

    const hands = await get("superintelligence-in-my-hands");
    assert.match(hands, /id="mel-graph-figure"/);
    assert.ok(hands.includes(`src="${original}"`));
    assert.ok(hands.includes(`href="${original}"`));
    const workshop = await get("compiling-a-novel");
    assert.doesNotMatch(workshop, /class="essay-plate/);
  }
});

test("every rendered essay has one title and complete localized discovery metadata", async () => {
  const origin = "https://eggp.dev";
  const languages = ["ko", "en"];
  const sitemap = await readFile(path.join(output, "sitemap-0.xml"), "utf8");
  const urls = (doc, tag) =>
    [
      ...doc.matchAll(
        new RegExp(
          "<" +
            tag +
            ">https://eggp\\.dev(/essays/(?:ko|en)/[^<]+/)</" +
            tag +
            ">",
          "g",
        ),
      ),
    ].map((match) => match[1]);
  const routes = new Set(urls(sitemap, "loc"));
  assert.ok(routes.size > 0);
  const titles = new Set();
  const descriptions = new Set();
  for (const lang of languages) {
    const feed = `/rss/${lang}.xml`;
    const localized = new Set(
      [...routes].filter((route) => route.startsWith(`/essays/${lang}/`)),
    );
    const rss = await readFile(path.join(output, feed), "utf8");
    assert.deepEqual(new Set(urls(rss, "link")), localized);
    const directory = path.join(output, "essays", lang);
    const entries = await readdir(directory, {
      recursive: true,
      withFileTypes: true,
    });
    assert.deepEqual(
      new Set(
        entries
          .filter((entry) => entry.isFile() && entry.name === "index.html")
          .map(
            (entry) =>
              `/essays/${lang}/${path.relative(directory, entry.parentPath)}/`,
          ),
      ),
      localized,
    );
    for (const route of localized) {
      const html = await readPage(route);
      const head = html.split("</head>")[0];
      const pageTitle = head.match(/<title>([^<]+)<\/title>/)?.[1];
      const description = head.match(
        /<meta name="description" content="([^"]+)"/,
      )?.[1];
      const shareImage = head.match(
        /<meta property="og:image" content="([^"]+)"/,
      )?.[1];
      assert.ok(pageTitle && !titles.has(pageTitle), route + " title");
      assert.ok(
        description && !descriptions.has(description),
        route + " description",
      );
      titles.add(pageTitle);
      descriptions.add(description);
      assert.match(head, /name="robots" content="index, follow/);
      assert.ok(head.includes(`rel="canonical" href="${origin}${route}"`));
      assert.ok(head.includes(`type="application/rss+xml"`));
      assert.ok(head.includes(`href="${origin}${feed}"`));
      for (const alternate of languages) {
        const target = route.replace(
          `/essays/${lang}/`,
          `/essays/${alternate}/`,
        );
        if (routes.has(target))
          assert.ok(
            head.includes(`hreflang="${alternate}" href="${origin}${target}"`),
          );
      }
      assert.ok(
        shareImage?.startsWith(origin + "/og/essays/"),
        route + " share image",
      );
      assert.ok(
        (await stat(path.join(output, new URL(shareImage).pathname))).isFile(),
      );
      assert.ok(head.includes(`name="twitter:image" content="${shareImage}"`));
      assert.ok(
        head.includes('name="twitter:card" content="summary_large_image"'),
      );
      const article = JSON.parse(
        head.match(
          /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
        )?.[1],
      );
      assert.equal(article["@type"], "Article");
      assert.equal(article.author["@type"], "Person");
      assert.equal(article.url, origin + route);
      assert.equal(article.inLanguage, lang);
      assert.ok(article.datePublished);
      assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, route);
      assert.match(
        html,
        /<article\b[^>]*>[\s\S]+<h1\b[^>]*>[\s\S]+<p\b[^>]*>[\s\S]+<\/article>/,
      );
    }
  }
});
