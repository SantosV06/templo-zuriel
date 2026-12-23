export const SITE = "https://templozuriel.com";

export function pageMeta(path: string, title: string, description: string, index = true) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: index ? "index, follow" : "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: `${SITE}${path}` }],
  };
}
