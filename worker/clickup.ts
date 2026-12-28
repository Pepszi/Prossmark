// Creates ClickUp tasks and fills the list's custom fields whose names match the submitted labels.
export interface ClickUpEnv {
  CLICKUP_LIST_ID: string;
  /** Secret, set in Cloudflare (or in .dev.vars locally). */
  CLICKUP_API_TOKEN?: string;
  /** Only overridden for local testing. */
  CLICKUP_API_URL?: string;
}

export interface Answer {
  label: string;
  value: string;
}

interface CustomField {
  id: string;
  name: string;
  type: string;
  type_config?: { options?: { id: string; name?: string; label?: string }[] };
}

const normalize = (text: string) => text.trim().toLowerCase();

/** Converts an answer to what the field type accepts, or undefined if it doesn't fit. */
function toFieldValue(field: CustomField, value: string): string | undefined {
  switch (field.type) {
    case "short_text":
    case "text":
    case "email":
      return value;
    case "phone": {
      const phone = value.replace(/[^\d+]/g, "").replace(/^06/, "+36").replace(/^00/, "+");
      return /^\+\d{8,15}$/.test(phone) ? phone : undefined;
    }
    case "url": {
      const url = /^https?:\/\//i.test(value) ? value : `https://${value}`;
      return URL.canParse(url) && new URL(url).hostname.includes(".") ? url : undefined;
    }
    case "drop_down":
      // The plan answer continues with the price ("PLUS – 24 900 Ft"), so the option may be just its start.
      return field.type_config?.options?.find((option) => {
        const name = normalize(option.name ?? option.label ?? "");
        return name && (normalize(value) === name || normalize(value).startsWith(`${name} `));
      })?.id;
    default:
      return undefined;
  }
}

export async function createTask(env: ClickUpEnv, name: string, answers: Answer[]): Promise<void> {
  const { CLICKUP_LIST_ID: listId, CLICKUP_API_TOKEN: token } = env;
  if (!listId || !token) throw new Error("ClickUp list ID or API token is not set");

  const call = (path: string, body?: object) =>
    fetch(`${env.CLICKUP_API_URL || "https://api.clickup.com/api/v2"}/list/${listId}/${path}`, {
      method: body ? "POST" : "GET",
      headers: { Authorization: token, "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(8_000),
    });

  // The description always holds every answer, so nothing is lost if a field is missing or refused.
  const description = answers.map(({ label, value }) => `${label}: ${value}`).join("\n");

  let fields: CustomField[] = [];
  try {
    const response = await call("field");
    if (!response.ok) throw new Error(`status ${response.status}`);
    fields = ((await response.json()) as { fields?: CustomField[] }).fields ?? [];
  } catch (error) {
    console.warn("ClickUp custom fields could not be read:", error instanceof Error ? error.message : "unknown error");
  }

  const custom_fields = answers.flatMap(({ label, value }) => {
    const field = fields.find((candidate) => normalize(candidate.name) === normalize(label));
    const fieldValue = field && toFieldValue(field, value);
    return field && fieldValue ? [{ id: field.id, value: fieldValue }] : [];
  });

  let response = await call("task", { name, description, custom_fields });
  if (response.status === 400 && custom_fields.length) {
    console.warn("ClickUp refused the custom fields, saving the task without them");
    response = await call("task", { name, description });
  }
  if (!response.ok) throw new Error(`ClickUp answered with status ${response.status}`);
}
