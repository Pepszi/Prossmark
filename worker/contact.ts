// Validates a contact form submission and saves it as a task in a ClickUp list.
import { contact } from "../src/data/navigation";
import { createTask, type ClickUpEnv } from "./clickup";

export type ContactEnv = ClickUpEnv;

const fields = [
  { name: "name", label: "Név", max: 200, required: true },
  { name: "company", label: "Cégnév", max: 200 },
  { name: "email", label: "E-mail cím", max: 254, required: true },
  { name: "phone", label: "Telefonszám", max: 50 },
  { name: "business", label: "Tevékenység", max: 300, required: true },
  { name: "plan", label: "Csomag", max: 200 },
  { name: "website", label: "Jelenlegi weboldal", max: 500 },
  { name: "message", label: "Üzenet", max: 10000 },
];

function errorPage(status: number, message: string): Response {
  const html = `<!doctype html><html lang="hu"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Hiba | Prossmark</title><p>${message}</p><p><a href="/kapcsolat">Vissza a kapcsolati oldalra</a></p></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

export async function handleContact(request: Request, env: ContactEnv): Promise<Response> {
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });

  const { origin } = new URL(request.url);
  if (request.headers.get("Origin") !== origin) return errorPage(403, "Az űrlapot csak a webhelyünkről lehet elküldeni.");

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return errorPage(400, "Az űrlap adatait nem sikerült feldolgozni.");
  }

  const success = Response.redirect(`${origin}/koszonjuk`, 303);
  // Only bots fill in the hidden field; let them think the message went through.
  if (form.get("_honey")) return success;

  const values = fields.map((field) => ({ ...field, value: String(form.get(field.name) ?? "").trim() }));
  const get = (name: string) => values.find((field) => field.name === name)?.value ?? "";
  const isValid =
    values.every(({ value, max, required }) => value.length <= max && (!required || value)) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email")) &&
    form.has("privacy");
  if (!isValid) return errorPage(400, "Kérjük, ellenőrizd az űrlap mezőit, és töltsd ki az összes kötelezőt.");

  const title = `Új érdeklődő: ${get("name")}${get("company") && ` (${get("company")})`}`;
  const answers = values.filter(({ value }) => value);

  try {
    await createTask(env, title, answers);
  } catch (error) {
    // Log only the reason, never the visitor's data.
    console.error("Contact form:", error instanceof Error ? error.message : "unknown error");
    return errorPage(502, `Az üzenetedet most nem sikerült elküldeni. Írj nekünk a ${contact.email} címre.`);
  }
  return success;
}
