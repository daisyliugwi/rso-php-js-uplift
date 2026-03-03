import { CONFIG } from "./config.js";
console.log("CONFIG loaded:", CONFIG);

/**
 * Builds a URL with query params.
 * Supports array params (repeated keys) like entity_type[]= in PHP.
 */
function buildUrl(path, params) {
  const cleanPath = String(path).replace(/^\/+/, ""); // strip leading slash
  const url = new URL(cleanPath, CONFIG.apiBase);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null || value === "") continue;

      if (Array.isArray(value)) {
        value.forEach((v) => {
          if (v !== undefined && v !== null && v !== "")
            url.searchParams.append(key, String(v));
        });
      } else {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url.toString();
}

export async function apiGet(path, params) {
  const url = buildUrl(path, params);
  const resp = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!resp.ok) {
    const body = await resp.text().catch(() => "");
    throw new Error(`GET ${url} failed (${resp.status}) ${body}`.trim());
  }

  // Some endpoints might return empty string; handle safely
  const text = await resp.text();
  return text ? JSON.parse(text) : null;
}

export async function apiPostForm(path, formObj) {
  const url = new URL(path, CONFIG.apiBase).toString();

  const resp = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: new URLSearchParams(formObj).toString(),
  });

  if (!resp.ok) {
    const body = await resp.text().catch(() => "");
    throw new Error(`POST ${url} failed (${resp.status}) ${body}`.trim());
  }

  const text = await resp.text();
  return text ? JSON.parse(text) : null;
}