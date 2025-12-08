"use client"

import type { JournalEntry } from "@/types/journal"
import { cn } from "@/lib/utils"

interface EntryListItemProps {
  entry: JournalEntry
  isSelected: boolean
  onSelect: (id: number) => void
}

export function EntryListItem({ entry, isSelected, onSelect }: EntryListItemProps) {
  // Format date for display
  const formattedDate = new Date(entry.updated_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  // Get title or first line of body as preview
  const displayTitle = entry.title || entry.body.split("\n")[0] || "Untitled"

  return (
    <button
      onClick={() => onSelect(entry.id)}
      className={cn("w-full text-left p-3 rounded-md transition-colors hover:bg-accent", isSelected && "bg-accent")}
    >
      <div className="font-medium text-sm truncate">{displayTitle}</div>
      <div className="text-xs text-muted-foreground mt-1">{formattedDate}</div>
    </button>
  )
}
