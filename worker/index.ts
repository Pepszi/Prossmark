// Cloudflare Worker entry: handles the contact form and passes every other request to the static site.
import { handleContact, type ContactEnv } from "./contact";

interface Env extends ContactEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    return pathname === "/api/contact" ? handleContact(request, env) : env.ASSETS.fetch(request);
  },
};
