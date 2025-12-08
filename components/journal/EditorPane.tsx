"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { JournalEntry } from "@/types/journal"
import { Save, Trash2 } from "lucide-react"

interface EditorPaneProps {
  entry: JournalEntry | null
  onSave: (id: number, title: string, body: string) => Promise<void>
  onDelete: (id: number) => Promise<void>
  isSaving: boolean
  isDeleting: boolean
}

export function EditorPane({ entry, onSave, onDelete, isSaving, isDeleting }: EditorPaneProps) {
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [hasChanges, setHasChanges] = useState(false)

  // Update local state when entry changes
  useEffect(() => {
    if (entry) {
      setTitle(entry.title)
      setBody(entry.body)
      setHasChanges(false)
    }
  }, [entry])

  const handleTitleChange = (value: string) => {
    setTitle(value)
    setHasChanges(true)
  }

  const handleBodyChange = (value: string) => {
    setBody(value)
    setHasChanges(true)
  }

  const handleSave = async () => {
    if (entry) {
      await onSave(entry.id, title, body)
      setHasChanges(false)
    }
  }

  const handleDelete = async () => {
    if (entry && confirm("Are you sure you want to delete this entry?")) {
      await onDelete(entry.id)
    }
  }

  if (!entry) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Select an entry to edit or create a new one</p>
      </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col bg-background p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <Input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Entry title..."
          className="text-2xl font-semibold border-0 px-0 focus-visible:ring-0"
        />
        <div className="flex gap-2 flex-shrink-0">
          <Button onClick={handleSave} disabled={!hasChanges || isSaving} size="sm">
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Save"}
          </Button>
          <Button onClick={handleDelete} disabled={isDeleting} variant="destructive" size="sm">
            <Trash2 className="w-4 h-4 mr-2" />
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>

      <textarea
        value={body}
        onChange={(e) => handleBodyChange(e.target.value)}
        placeholder="Start writing..."
        className="flex-1 w-full resize-none bg-transparent border-0 focus:outline-none focus:ring-0 p-0 text-foreground"
      />

      {hasChanges && <p className="text-xs text-muted-foreground mt-2">Unsaved changes</p>}
    </div>
  )
}
