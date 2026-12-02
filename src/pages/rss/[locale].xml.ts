import rss from "@astrojs/rss";
import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { copy, essayFeedPaths, sectionPaths } from "../../lib/i18n";

export const getStaticPaths: GetStaticPaths = () => [
  { params: { locale: "ko" } },
  { params: { locale: "en" } },
];

export const GET: APIRoute = async ({ params, site }) => {
  const locale = params.locale;
  if (locale !== "ko" && locale !== "en") {
    return new Response(null, { status: 404 });
  }
  if (!site)
    throw new Error("A canonical site URL is required for the RSS feed.");

  const essays = await getCollection("essays", ({ data, id }) => {
    return !data.draft && id.startsWith(`${locale}/`);
  });

  return rss({
    title: locale === "ko" ? "eggp. 에세이 (한국어)" : "eggp. Essays (English)",
    description: copy[locale].essays.description,
    site: new URL(sectionPaths[locale].essays, site),
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    customData: `<language>${locale}</language><atom:link href="${new URL(essayFeedPaths[locale], site)}" rel="self" type="application/rss+xml"/>`,
    items: essays
      .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
      .map(({ id, data }) => ({
        title: data.title,
        description: data.seoDescription ?? data.description,
        pubDate: data.date,
        link: `/essays/${id}/`,
        categories: data.tags,
      })),
  });
};
