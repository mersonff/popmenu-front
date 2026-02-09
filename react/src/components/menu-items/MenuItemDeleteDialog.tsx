import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { MenuItem } from "@/types/api"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  menuItem: MenuItem | null
  loading?: boolean
  onConfirm: () => void
}

export function MenuItemDeleteDialog({
  open,
  onOpenChange,
  menuItem,
  loading,
  onConfirm,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Remove Menu Item</DialogTitle>
          <DialogDescription>
            Are you sure you want to remove &quot;{menuItem?.name}&quot; from
            this menu?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" disabled={loading} onClick={onConfirm}>
            Remove
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
