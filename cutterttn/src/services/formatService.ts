import { API_ENDPOINTS, DEFAULT_IMPERSONATE_CLIENT } from "@/config/api";

export async function getVideoFormats(url: string) {
  const res = await fetch(API_ENDPOINTS.formats, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url,
      impersonate_client: DEFAULT_IMPERSONATE_CLIENT,
    }),
  });

  return res.json();
}
