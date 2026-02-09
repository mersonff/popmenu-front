import { useState } from "react"
import { Plus, Pencil, Trash2, UtensilsCrossed } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { MenuItemForm } from "./MenuItemForm"
import { MenuItemDeleteDialog } from "./MenuItemDeleteDialog"
import {
  useMenuItems,
  useCreateMenuItem,
  useUpdateMenuItem,
  useDeleteMenuItem,
} from "@/hooks/use-menu-items"
import type { MenuItem, MenuItemFormData } from "@/types/api"

interface Props {
  restaurantId: number
  menuId: number
}

function formatPrice(price: string) {
  return `$${Number(price).toFixed(2)}`
}

export function MenuItemList({ restaurantId, menuId }: Props) {
  const { data: items, isLoading } = useMenuItems(restaurantId, menuId)
  const createMutation = useCreateMenuItem(restaurantId, menuId)
  const updateMutation = useUpdateMenuItem(restaurantId, menuId)
  const deleteMutation = useDeleteMenuItem(restaurantId, menuId)

  const [formOpen, setFormOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deletingItem, setDeletingItem] = useState<MenuItem | null>(null)

  function openCreate() {
    setEditingItem(null)
    setFormOpen(true)
  }

  function openEdit(item: MenuItem) {
    setEditingItem(item)
    setFormOpen(true)
  }

  function openDelete(item: MenuItem) {
    setDeletingItem(item)
    setDeleteOpen(true)
  }

  async function handleSubmit(data: MenuItemFormData) {
    try {
      if (editingItem) {
        await updateMutation.mutateAsync({ id: editingItem.id, data })
        toast.success("Menu item updated")
      } else {
        await createMutation.mutateAsync(data)
        toast.success("Menu item added")
      }
      setFormOpen(false)
    } catch (err) {
      toast.error((err as Error).message)
    }
  }

  async function handleDelete() {
    if (!deletingItem) return
    try {
      await deleteMutation.mutateAsync(deletingItem.id)
      toast.success("Menu item removed")
      setDeleteOpen(false)
    } catch (err) {
      toast.error((err as Error).message)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Menu Items</h2>
        <Button size="sm" onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : !items?.length ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
          <UtensilsCrossed className="h-10 w-10 text-muted-foreground" />
          <h3 className="mt-3 text-base font-semibold">No items yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Add your first menu item.
          </p>
          <Button size="sm" className="mt-3" onClick={openCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Add Item
          </Button>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="w-24 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="text-muted-foreground max-w-xs truncate">
                  {item.description}
                </TableCell>
                <TableCell className="text-right font-mono">
                  {formatPrice(item.price)}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => openEdit(item)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => openDelete(item)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <MenuItemForm
        open={formOpen}
        onOpenChange={setFormOpen}
        menuItem={editingItem}
        loading={createMutation.isPending || updateMutation.isPending}
        onSubmit={handleSubmit}
      />

      <MenuItemDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        menuItem={deletingItem}
        loading={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </div>
  )
}
