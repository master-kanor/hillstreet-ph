import { auth } from "./lib/auth";

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return json({ ok: true, service: "hillstreet-ph-auth" });
    }

    try {
      return await auth.handler(request);
    } catch (error) {
      return json(
        {
          error: "auth_not_configured",
          detail: String(error).slice(0, 160),
        },
        500,
      );
    }
  },
};
