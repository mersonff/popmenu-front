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
import type { Restaurant, RestaurantFormData } from "@/types/api"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  restaurant?: Restaurant | null
  loading?: boolean
  onSubmit: (data: RestaurantFormData) => void
}

export function RestaurantForm({
  open,
  onOpenChange,
  restaurant,
  loading,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<RestaurantFormData>({
    name: "",
    address: "",
    phone: "",
  })

  useEffect(() => {
    if (open && restaurant) {
      setForm({
        name: restaurant.name,
        address: restaurant.address || "",
        phone: restaurant.phone || "",
      })
    } else if (open) {
      setForm({ name: "", address: "", phone: "" })
    }
  }, [open, restaurant])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit({ ...form })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {restaurant ? "Edit" : "Create"} Restaurant
          </DialogTitle>
          <DialogDescription>
            {restaurant
              ? "Update restaurant details."
              : "Add a new restaurant."}
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Restaurant name"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="123 Main St"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="555-1234"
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
            <Button type="submit" disabled={!form.name || loading}>
              {restaurant ? "Save" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
