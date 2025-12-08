"use client"

import { useEffect, useState } from "react"

import { EditorPane } from "@/components/journal/EditorPane"
import { Sidebar } from "@/components/journal/Sidebar"
import { createEntry, deleteEntry, fetchEntries, fetchEntry, isMockMode, updateEntry } from "@/lib/api"
import type { JournalEntry } from "@/types/journal"

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null)
  const [selectedEntryId, setSelectedEntryId] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadEntries()
  }, [])

  const loadEntries = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await fetchEntries()
      setEntries(data)
      if (data.length > 0) {
        setSelectedEntryId(data[0].id)
        setSelectedEntry(data[0])
      } else {
        setSelectedEntryId(null)
        setSelectedEntry(null)
      }
    } catch (err) {
      setError("Failed to load entries")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectEntry = async (id: number) => {
    try {
      setError(null)
      setSelectedEntryId(id)
      // Prefer local data when available to avoid extra network calls
      const local = entries.find((entry) => entry.id === id)
      if (local) {
        setSelectedEntry(local)
      } else {
        const entry = await fetchEntry(id)
        setSelectedEntry(entry)
      }
    } catch (err) {
      setError("Failed to load entry")
      console.error(err)
    }
  }

  const handleNewEntry = async () => {
    try {
      setIsCreating(true)
      setError(null)
      const newEntry = await createEntry()

      // Optimistically update UI
      setEntries((prev) => [newEntry, ...prev].sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()))
      setSelectedEntry(newEntry)
      setSelectedEntryId(newEntry.id)
    } catch (err) {
      setError("Failed to create entry")
      console.error(err)
    } finally {
      setIsCreating(false)
    }
  }

  const handleSaveEntry = async (id: number, title: string, body: string) => {
    try {
      setIsSaving(true)
      setError(null)

      // Optimistically update UI
      const updatedEntry = await updateEntry(id, { title, body })

      setSelectedEntry(updatedEntry)
      setEntries((prev) =>
        prev
          .map((entry) => (entry.id === id ? updatedEntry : entry))
          .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      )
    } catch (err) {
      setError("Failed to save entry")
      console.error(err)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeleteEntry = async (id: number) => {
    try {
      setIsDeleting(true)
      setError(null)

      await deleteEntry(id)

      // Update UI after successful deletion
      setEntries((prev) => {
        const remaining = prev.filter((entry) => entry.id !== id)
        const next = remaining[0] ?? null
        setSelectedEntry(next)
        setSelectedEntryId(next ? next.id : null)
        return remaining
      })
    } catch (err) {
      setError("Failed to delete entry")
      console.error(err)
    } finally {
      setIsDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading journal...</p>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col">
      <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Journaling</span>
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          Mode: {isMockMode() ? "Mock data" : "API"}
        </span>
      </div>

      {error && (
        <div className="bg-destructive text-destructive-foreground px-4 py-2 text-sm">
          {error}{" "}
          <button onClick={loadEntries} className="underline">
            Retry
          </button>
        </div>
      )}

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: 25-30% width on desktop, full width on mobile */}
        <aside className="w-full md:w-[30%] lg:w-[25%] h-full overflow-hidden">
          <Sidebar
            entries={entries}
            selectedEntryId={selectedEntryId}
            onSelectEntry={handleSelectEntry}
            onNewEntry={handleNewEntry}
            isCreating={isCreating}
          />
        </aside>

        {/* Right Panel: 70-75% width on desktop, hidden on mobile when sidebar shown */}
        <main className="hidden md:block md:w-[70%] lg:w-[75%] h-full overflow-hidden">
          <EditorPane
            entry={selectedEntry}
            onSave={handleSaveEntry}
            onDelete={handleDeleteEntry}
            isSaving={isSaving}
            isDeleting={isDeleting}
          />
        </main>
      </div>
    </div>
  )
}
