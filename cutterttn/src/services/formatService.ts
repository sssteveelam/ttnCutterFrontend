import { API_ENDPOINTS } from "@/config/api";

export async function getVideoFormats(url: string) {
  const res = await fetch(API_ENDPOINTS.formats, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  return res.json();
}
