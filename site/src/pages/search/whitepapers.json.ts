import type { APIRoute } from "astro";
import { getWhitepapers } from "../../lib/whitepapers";

export const GET: APIRoute = async () => {
  const whitepapers = await getWhitepapers();
  return new Response(JSON.stringify(whitepapers), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600"
    }
  });
};
