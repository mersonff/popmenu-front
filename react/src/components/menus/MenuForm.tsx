import { useEffect, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import type { Menu, MenuFormData } from "@/types/api"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  menu?: Menu | null
  loading?: boolean
  onSubmit: (data: MenuFormData) => void
}

export function MenuForm({
  open,
  onOpenChange,
  menu,
  loading,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<MenuFormData>({
    name: "",
    description: "",
    active: true,
  })

  useEffect(() => {
    if (open && menu) {
      setForm({
        name: menu.name,
        description: menu.description || "",
        active: menu.active,
      })
    } else if (open) {
      setForm({ name: "", description: "", active: true })
    }
  }, [open, menu])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit({ ...form })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{menu ? "Edit" : "Create"} Menu</DialogTitle>
          <DialogDescription>
            {menu ? "Update menu details." : "Add a new menu."}
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Menu name"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Menu description"
              rows={3}
            />
          </div>
          <div className="flex items-center gap-2">
            <Switch
              id="active"
              checked={form.active}
              onCheckedChange={(checked) =>
                setForm({ ...form, active: checked })
              }
            />
            <Label htmlFor="active">Active</Label>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={!form.name || loading}>
              {menu ? "Save" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
