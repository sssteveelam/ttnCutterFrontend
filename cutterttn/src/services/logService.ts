import { API_BASE_URL } from "./../config/api";
import axios from "axios";

import { API_ENDPOINTS } from "@/config/api";

export interface Log {
  logId: string;
  userId: string;
  action: "download" | "cut";
  status: "completed" | "failed" | "pending";
  timestamp: string;
}

export type CreateLog = Omit<Log, "logId" | "timestamp">;

export async function sendLog(logData: CreateLog): Promise<Log> {
  try {
    const response = await axios.post(
      `${(API_ENDPOINTS.logs, logData)}`,
      logData
    );
    return response.data;
  } catch (e) {
    console.error("Error sending log:", e);
    throw e;
  }
}

export async function getLogs(userId: string) {
  try {
    const response = await axios.get(`${API_ENDPOINTS.logs}?userId=${userId}`);
    return response.data;
  } catch (e) {
    console.error("Error fetching log:", e);
    throw e;
  }
}
