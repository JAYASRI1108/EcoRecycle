import axios from "axios";
import API_BASE_URL from "../config/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

export function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
}

export function normalizeUser(user) {
  return {
    ...user,
    role: user?.role || "user",
    name: user?.name || user?.username || "User",
    username: user?.username || user?.name || "user",
  };
}

export function calculatePoints(type, qty) {
  const quantity = Number(qty);
  if (type === "Plastic") return quantity * 10;
  if (type === "Paper") return quantity * 5;
  if (type === "Glass") return quantity * 8;
  if (type === "Metal") return quantity * 12;
  return 0;
}

export async function fetchPickupRequests() {
  const response = await api.get("/pickupRequests");
  return response.data;
}

export async function createPickupRequest(item) {
  const response = await api.post("/pickupRequests", {
    id: item.id || createId("pickup"),
    ...item,
  });
  return response.data;
}

export async function updatePickupRequest(id, updates) {
  const response = await api.patch(`/pickupRequests/${id}`, updates);
  return response.data;
}

export async function fetchWasteEntries() {
  const response = await api.get("/waste");
  return response.data;
}

export async function createWasteEntry(item) {
  const response = await api.post("/waste", {
    id: item.id || createId("waste"),
    ...item,
  });
  return response.data;
}

export async function deleteWasteEntry(id) {
  await api.delete(`/waste/${id}`);
}

export async function fetchChallenges() {
  const response = await api.get("/challenges");
  return response.data;
}

export async function createChallenge(item) {
  const response = await api.post("/challenges", {
    id: item.id || createId("challenge"),
    ...item,
  });
  return response.data;
}

export async function deleteChallenge(id) {
  await api.delete(`/challenges/${id}`);
}

export async function fetchRewardHistory() {
  const response = await api.get("/rewardHistory");
  return response.data;
}

export async function createRewardHistoryEntry(item) {
  const response = await api.post("/rewardHistory", {
    id: item.id || createId("reward"),
    ...item,
  });
  return response.data;
}

export async function fetchUsers() {
  const response = await api.get("/users");
  return response.data.map(normalizeUser);
}

export async function createUser(item) {
  const response = await api.post("/users", {
    id: item.id || createId("user"),
    ...item,
  });
  return normalizeUser(response.data);
}

export async function updateUser(id, updates) {
  const response = await api.patch(`/users/${id}`, updates);
  return normalizeUser(response.data);
}
