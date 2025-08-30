"use client"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/components/auth-provider"
import { useState } from "react"

export default function SettingsPage() {
  const { user, updateProfile } = useAuth()
  const [name, setName] = useState(user?.name ?? "")
  const [title, setTitle] = useState(user?.title ?? "")
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl ?? "")
  const [saving, setSaving] = useState(false)

  return (
    <DashboardShell>
      <h1 className="text-2xl font-serif font-bold mb-6">Settings</h1>
      <form
        className="max-w-lg space-y-4"
        onSubmit={async (e) => {
          e.preventDefault()
          setSaving(true)
          await updateProfile({ name, title, avatarUrl })
          setSaving(false)
        }}
      >
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="title">Professional Title</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Senior Engineer"
          />
        </div>
        {/* <div>
          <Label htmlFor="avatar">Avatar URL</Label>
          <Input
            id="avatar"
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            placeholder="https://..."
          />
        </div> */}
        <div>
  <Label htmlFor="avatar">Avatar</Label>
  <Input
    id="avatar"
    type="file"
    accept="image/*"
    onChange={(e) => {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        setAvatarUrl(URL.createObjectURL(file)); // preview locally
        // 👉 Later: send `file` to backend or cloud storage
      }
    }}
  />
  {avatarUrl && (
    <img
      src={avatarUrl}
      alt="Profile Preview"
      className="mt-2 h-16 w-16 rounded-full object-cover"
    />
  )}
</div>

        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save changes"}
        </Button>
      </form>
    </DashboardShell>
  )
}
