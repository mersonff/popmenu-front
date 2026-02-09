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
import type { MenuItem, MenuItemFormData } from "@/types/api"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  menuItem?: MenuItem | null
  loading?: boolean
  onSubmit: (data: MenuItemFormData) => void
}

export function MenuItemForm({
  open,
  onOpenChange,
  menuItem,
  loading,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<MenuItemFormData>({
    name: "",
    description: "",
    price: "",
  })

  useEffect(() => {
    if (open && menuItem) {
      setForm({
        name: menuItem.name,
        description: menuItem.description,
        price: menuItem.price,
      })
    } else if (open) {
      setForm({ name: "", description: "", price: "" })
    }
  }, [open, menuItem])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit({ ...form })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{menuItem ? "Edit" : "Add"} Menu Item</DialogTitle>
          <DialogDescription>
            {menuItem ? "Update item details." : "Add a new menu item."}
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Item name"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Item description"
              rows={3}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="price">Price *</Label>
            <Input
              id="price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              required
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                !form.name || !form.description || !form.price || loading
              }
            >
              {menuItem ? "Save" : "Add"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
