"use client"

import { Button } from "@/components/ui/button"
import { EntryListItem } from "./EntryListItem"
import type { JournalEntry } from "@/types/journal"
import { PlusIcon } from "@radix-ui/react-icons"

interface SidebarProps {
  entries: JournalEntry[]
  selectedEntryId: number | null
  onSelectEntry: (id: number) => void
  onNewEntry: () => void
  isCreating: boolean
}

export function Sidebar({ entries, selectedEntryId, onSelectEntry, onNewEntry, isCreating }: SidebarProps) {
  return (
    <div className="w-full h-full border-r border-border bg-card p-4 flex flex-col">
      <div className="mb-4">
        <Button onClick={onNewEntry} disabled={isCreating} className="w-full">
          <PlusIcon className="w-4 h-4 mr-2" />
          {isCreating ? "Creating..." : "New Entry"}
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2">
        {entries.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">No entries yet. Create your first one!</p>
        ) : (
          entries.map((entry) => (
            <EntryListItem
              key={entry.id}
              entry={entry}
              isSelected={entry.id === selectedEntryId}
              onSelect={onSelectEntry}
            />
          ))
        )}
      </div>
    </div>
  )
}
