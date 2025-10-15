export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export const DEFAULT_IMPERSONATE_CLIENT =
  process.env.NEXT_PUBLIC_IMPERSONATE_CLIENT ?? "chrome";

export const API_ENDPOINTS = {
  download: `${API_BASE_URL}/api/download`,
  formats: `${API_BASE_URL}/api/formats`,
  logs: `${API_BASE_URL}/api/logs`,
  facebookThumbnail: `${API_BASE_URL}/api/get-facebook-thumbnail`,
  tiktokThumbnail: `${API_BASE_URL}/api/get-tiktok-thumbnail`,
} as const;
