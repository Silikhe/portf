import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      if (url.pathname === "/robots.txt" || url.pathname === "/sitemap.xml") {
        const origin = import.meta.env.VITE_PUBLIC_ORIGIN || url.origin;
        const sitemap = url.pathname === "/sitemap.xml";
        let content = "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n";
        if (sitemap) {
          const { projects } = await import("./lib/projects");
          const paths = ["/", "/about", "/work", ...projects.map((p) => "/work/" + p.slug)];
          content =
            '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            paths
              .map(
                (path) =>
                  "<url><loc>" +
                  new URL(path, origin).href.replaceAll("&", "&amp;") +
                  "</loc></url>",
              )
              .join("\n") +
            "</urlset>";
        }
        return new Response(request.method === "HEAD" ? null : content, {
          headers: {
            "Content-Type": (sitemap ? "application/xml" : "text/plain") + "; charset=utf-8",
            "Cache-Control": "public, max-age=300, s-maxage=3600",
          },
        });
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      // Only cache successful, anonymous portfolio HTML at the edge.
      if (
        request.method === "GET" &&
        !url.search &&
        response.status === 200 &&
        /^\/(?:about|work(?:\/[a-z0-9-]+)?)?$/.test(url.pathname) &&
        response.headers.get("content-type")?.includes("text/html") &&
        !request.headers.has("authorization") &&
        !request.headers.has("cookie") &&
        !response.headers.has("set-cookie") &&
        !response.headers.has("cache-control")
      ) {
        response.headers.set(
          "Cache-Control",
          "public, max-age=0, s-maxage=3600, stale-while-revalidate=60",
        );
      }
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
