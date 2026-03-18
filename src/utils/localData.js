const STORAGE_KEYS = {
  pickupRequests: "eco_pickup_requests",
  wasteEntries: "eco_waste_entries",
  challenges: "eco_challenges",
};

function readJson(key, fallback) {
  if (typeof window === "undefined") return fallback;

  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
}

export function getPickupRequests() {
  return readJson(STORAGE_KEYS.pickupRequests, []);
}

export function savePickupRequests(items) {
  writeJson(STORAGE_KEYS.pickupRequests, items);
}

export function addPickupRequest(item) {
  const items = getPickupRequests();
  const nextItem = { id: item.id || createId("pickup"), ...item };
  savePickupRequests([...items, nextItem]);
  return nextItem;
}

export function updatePickupRequest(id, updates) {
  const items = getPickupRequests();
  const nextItems = items.map((item) => (item.id === id ? { ...item, ...updates, id: item.id } : item));
  savePickupRequests(nextItems);
  return nextItems.find((item) => item.id === id) || null;
}

export function deletePickupRequest(id) {
  const items = getPickupRequests();
  const nextItems = items.filter((item) => item.id !== id);
  savePickupRequests(nextItems);
}

export function getWasteEntries() {
  return readJson(STORAGE_KEYS.wasteEntries, []);
}

export function saveWasteEntries(items) {
  writeJson(STORAGE_KEYS.wasteEntries, items);
}

export function addWasteEntry(item) {
  const items = getWasteEntries();
  const nextItem = { id: item.id || createId("waste"), ...item };
  saveWasteEntries([...items, nextItem]);
  return nextItem;
}

export function deleteWasteEntry(id) {
  const items = getWasteEntries();
  const nextItems = items.filter((item) => item.id !== id);
  saveWasteEntries(nextItems);
}

export function getChallenges() {
  return readJson(STORAGE_KEYS.challenges, []);
}

export function saveChallenges(items) {
  writeJson(STORAGE_KEYS.challenges, items);
}

export function addChallenge(item) {
  const items = getChallenges();
  const nextItem = { id: item.id || createId("challenge"), ...item };
  saveChallenges([...items, nextItem]);
  return nextItem;
}

export function deleteChallenge(id) {
  const items = getChallenges();
  const nextItems = items.filter((item) => item.id !== id);
  saveChallenges(nextItems);
}

export function calculatePoints(type, qty) {
  const quantity = Number(qty);
  if (type === "Plastic") return quantity * 10;
  if (type === "Paper") return quantity * 5;
  if (type === "Glass") return quantity * 8;
  if (type === "Metal") return quantity * 12;
  return 0;
}
