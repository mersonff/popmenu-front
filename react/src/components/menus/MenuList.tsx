import { useState } from "react"
import { Plus, Pencil, Trash2, BookOpen } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { MenuForm } from "./MenuForm"
import { MenuDeleteDialog } from "./MenuDeleteDialog"
import { MenuItemList } from "@/components/menu-items/MenuItemList"
import {
  useMenus,
  useCreateMenu,
  useUpdateMenu,
  useDeleteMenu,
} from "@/hooks/use-menus"
import type { Menu, MenuFormData } from "@/types/api"

interface Props {
  restaurantId: number
}

export function MenuList({ restaurantId }: Props) {
  const { data: menus, isLoading } = useMenus(restaurantId)
  const createMutation = useCreateMenu(restaurantId)
  const updateMutation = useUpdateMenu(restaurantId)
  const deleteMutation = useDeleteMenu(restaurantId)

  const [formOpen, setFormOpen] = useState(false)
  const [editingMenu, setEditingMenu] = useState<Menu | null>(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deletingMenu, setDeletingMenu] = useState<Menu | null>(null)

  function openCreate() {
    setEditingMenu(null)
    setFormOpen(true)
  }

  function openEdit(m: Menu) {
    setEditingMenu(m)
    setFormOpen(true)
  }

  function openDelete(m: Menu) {
    setDeletingMenu(m)
    setDeleteOpen(true)
  }

  async function handleSubmit(data: MenuFormData) {
    try {
      if (editingMenu) {
        await updateMutation.mutateAsync({ id: editingMenu.id, data })
        toast.success("Menu updated")
      } else {
        await createMutation.mutateAsync(data)
        toast.success("Menu created")
      }
      setFormOpen(false)
    } catch (err) {
      toast.error((err as Error).message)
    }
  }

  async function handleDelete() {
    if (!deletingMenu) return
    try {
      await deleteMutation.mutateAsync(deletingMenu.id)
      toast.success("Menu deleted")
      setDeleteOpen(false)
    } catch (err) {
      toast.error((err as Error).message)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Menus</h2>
        <Button size="sm" onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          New Menu
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : !menus?.length ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
          <BookOpen className="h-10 w-10 text-muted-foreground" />
          <h3 className="mt-3 text-base font-semibold">No menus yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Create your first menu.
          </p>
          <Button size="sm" className="mt-3" onClick={openCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Create Menu
          </Button>
        </div>
      ) : (
        <Accordion type="multiple" className="rounded-lg border">
          {menus.map((m) => (
            <AccordionItem key={m.id} value={String(m.id)}>
              <AccordionTrigger className="px-4 hover:no-underline">
                <div className="flex items-center gap-3">
                  <span className="font-medium">{m.name}</span>
                  <Badge variant={m.active ? "default" : "secondary"} className="text-xs">
                    {m.active ? "Active" : "Inactive"}
                  </Badge>
                  {m.description && (
                    <span className="text-sm text-muted-foreground hidden sm:inline">
                      {m.description}
                    </span>
                  )}
                </div>
                <div
                  className="flex items-center gap-1 mr-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => openEdit(m)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => openDelete(m)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4">
                <MenuItemList restaurantId={restaurantId} menuId={m.id} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}

      <MenuForm
        open={formOpen}
        onOpenChange={setFormOpen}
        menu={editingMenu}
        loading={createMutation.isPending || updateMutation.isPending}
        onSubmit={handleSubmit}
      />

      <MenuDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        menu={deletingMenu}
        loading={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </div>
  )
}
