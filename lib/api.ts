import { mockEntries } from "@/lib/journal/mockData";
import type { JournalEntry } from "@/types/journal";

const useMock = process.env.NEXT_PUBLIC_USE_MOCK !== "false"; // default to mock-friendly during early dev
const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

let mockStore = [...mockEntries];

function apiBase(): string {
  if (!baseUrl) {
    throw new Error(
      "NEXT_PUBLIC_API_BASE_URL is not set. Add it to .env.local (e.g. http://localhost:8000) and set NEXT_PUBLIC_USE_MOCK=false to use the Django API.",
    );
  }
  return baseUrl.replace(/\/+$/, "");
}

function entriesUrl(id?: number) {
  return id ? `${apiBase()}/api/journal/entries/${id}/` : `${apiBase()}/api/journal/entries/`;
}

export function isMockMode(): boolean {
  return useMock;
}

export async function fetchEntries(): Promise<JournalEntry[]> {
  if (useMock) {
    // Return a copy to avoid accidental mutation.
    return [...mockStore].sort(
      (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    );
  }

  const res = await fetch(entriesUrl(), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch entries (${res.status})`);
  }
  return res.json();
}

export async function fetchEntry(id: number): Promise<JournalEntry> {
  if (useMock) {
    const entry = mockStore.find((item) => item.id === id);
    if (!entry) {
      throw new Error("Entry not found");
    }
    return entry;
  }

  const res = await fetch(entriesUrl(id), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch entry (${res.status})`);
  }
  return res.json();
}

export async function createEntry(): Promise<JournalEntry> {
  if (useMock) {
    const now = new Date().toISOString();
    const nextId = mockStore.length ? Math.max(...mockStore.map((e) => e.id)) + 1 : 1;
    const newEntry: JournalEntry = { id: nextId, title: "Untitled", body: "", created_at: now, updated_at: now };
    mockStore = [newEntry, ...mockStore];
    return newEntry;
  }

  const res = await fetch(entriesUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Untitled", body: "" }),
  });
  if (!res.ok) {
    throw new Error(`Failed to create entry (${res.status})`);
  }
  return res.json();
}

export async function updateEntry(id: number, data: { title: string; body: string }): Promise<JournalEntry> {
  if (useMock) {
    mockStore = mockStore.map((entry) =>
      entry.id === id ? { ...entry, ...data, updated_at: new Date().toISOString() } : entry,
    );
    const updated = mockStore.find((entry) => entry.id === id);
    if (!updated) {
      throw new Error("Entry not found");
    }
    return updated;
  }

  const res = await fetch(entriesUrl(id), {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error(`Failed to update entry (${res.status})`);
  }
  return res.json();
}

export async function deleteEntry(id: number): Promise<void> {
  if (useMock) {
    mockStore = mockStore.filter((entry) => entry.id !== id);
    return;
  }

  const res = await fetch(entriesUrl(id), { method: "DELETE" });
  if (!res.ok && res.status !== 204) {
    throw new Error(`Failed to delete entry (${res.status})`);
  }
}
