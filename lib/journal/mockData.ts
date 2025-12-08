import type { JournalEntry } from "@/types/journal";

export const mockEntries: JournalEntry[] = [
  {
    id: 1,
    title: "Morning reflections",
    body: "Woke up early and watched the sunrise. Feeling calm and optimistic about the day ahead.",
    created_at: "2024-01-02T08:00:00Z",
    updated_at: "2024-01-02T08:15:00Z",
  },
  {
    id: 2,
    title: "Ideas for the app",
    body: "Brainstormed features: offline mode, simple tags, and export to Markdown. Need to keep scope tiny.",
    created_at: "2024-02-10T10:00:00Z",
    updated_at: "2024-02-11T12:30:00Z",
  },
  {
    id: 3,
    title: "Evening notes",
    body: "Walked around the park after dinner. Thinking about trying a new writing routine tomorrow.",
    created_at: "2024-03-05T19:00:00Z",
    updated_at: "2024-03-05T19:45:00Z",
  },
];
