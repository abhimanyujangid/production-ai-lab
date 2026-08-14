/**
 * Every RAG network call goes through this helper so we can see
 * URL, purpose, and payload size — the Phase 0 learning goal.
 */
export async function loggedFetch(
  url: string,
  purpose: string,
  init: RequestInit,
): Promise<Response> {
  const body = typeof init.body === "string" ? init.body : "";
  const payloadBytes = new TextEncoder().encode(body).length;
  const method = init.method ?? "GET";

  console.log(`[http] ${method} ${url}`);
  console.log(`  purpose: ${purpose}`);
  console.log(`  payload: ${payloadBytes} bytes`);

  const started = Date.now();
  const response = await fetch(url, init);
  console.log(`  status: ${response.status} (${Date.now() - started}ms)`);

  return response;
}

export async function readJson<T>(response: Response, purpose: string): Promise<T> {
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`${purpose} failed (${response.status}): ${text.slice(0, 500)}`);
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(`${purpose} returned non-JSON: ${text.slice(0, 200)}`);
  }
}
