import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { Restaurant } from "@/types/api"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  restaurant: Restaurant | null
  loading?: boolean
  onConfirm: () => void
}

export function RestaurantDeleteDialog({
  open,
  onOpenChange,
  restaurant,
  loading,
  onConfirm,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete Restaurant</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete &quot;{restaurant?.name}&quot;? This
            will also delete all associated menus. This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" disabled={loading} onClick={onConfirm}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
