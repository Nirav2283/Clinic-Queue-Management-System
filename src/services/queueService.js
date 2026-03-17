import { api } from "./api";

export async function getQueueService() {
  try {
    const res = await api.get("/doctor/queue");
    return res.data;
  } catch (err) {
    console.error("Fetch Queue Error:", err.message);
    return [];
  }
}