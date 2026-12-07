import { SITE_URL } from "@/lib/seo";

// Served as a route (not app/robots.ts) so it can carry the Content-Signal
// line, which MetadataRoute.Robots has no field for. See contentsignals.org.
const AI_BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
];

const BODY = [
  "User-Agent: *",
  "Content-Signal: search=yes, ai-input=yes, ai-train=no",
  "Allow: /",
  "",
  // Allow all major AI crawlers explicitly
  ...AI_BOTS.flatMap((bot) => [`User-Agent: ${bot}`, "Allow: /", ""]),
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  "",
].join("\n");

export const dynamic = "force-static";

export function GET() {
  return new Response(BODY, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
