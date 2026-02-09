import { useState } from "react"
import { Plus, Store } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { RestaurantCard } from "./RestaurantCard"
import { RestaurantForm } from "./RestaurantForm"
import { RestaurantDeleteDialog } from "./RestaurantDeleteDialog"
import {
  useRestaurants,
  useCreateRestaurant,
  useUpdateRestaurant,
  useDeleteRestaurant,
} from "@/hooks/use-restaurants"
import type { Restaurant, RestaurantFormData } from "@/types/api"

export function RestaurantList() {
  const { data: restaurants, isLoading } = useRestaurants()
  const createMutation = useCreateRestaurant()
  const updateMutation = useUpdateRestaurant()
  const deleteMutation = useDeleteRestaurant()

  const [formOpen, setFormOpen] = useState(false)
  const [editingRestaurant, setEditingRestaurant] =
    useState<Restaurant | null>(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deletingRestaurant, setDeletingRestaurant] =
    useState<Restaurant | null>(null)

  function openCreate() {
    setEditingRestaurant(null)
    setFormOpen(true)
  }

  function openEdit(r: Restaurant) {
    setEditingRestaurant(r)
    setFormOpen(true)
  }

  function openDelete(r: Restaurant) {
    setDeletingRestaurant(r)
    setDeleteOpen(true)
  }

  async function handleSubmit(data: RestaurantFormData) {
    try {
      if (editingRestaurant) {
        await updateMutation.mutateAsync({
          id: editingRestaurant.id,
          data,
        })
        toast.success("Restaurant updated")
      } else {
        await createMutation.mutateAsync(data)
        toast.success("Restaurant created")
      }
      setFormOpen(false)
    } catch (err) {
      toast.error((err as Error).message)
    }
  }

  async function handleDelete() {
    if (!deletingRestaurant) return
    try {
      await deleteMutation.mutateAsync(deletingRestaurant.id)
      toast.success("Restaurant deleted")
      setDeleteOpen(false)
    } catch (err) {
      toast.error((err as Error).message)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Restaurants</h1>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          New Restaurant
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-36 rounded-xl" />
          ))}
        </div>
      ) : !restaurants?.length ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
          <Store className="h-12 w-12 text-muted-foreground" />
          <h2 className="mt-4 text-lg font-semibold">No restaurants yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Get started by creating your first restaurant.
          </p>
          <Button className="mt-4" onClick={openCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Create Restaurant
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((r) => (
            <RestaurantCard
              key={r.id}
              restaurant={r}
              onEdit={openEdit}
              onDelete={openDelete}
            />
          ))}
        </div>
      )}

      <RestaurantForm
        open={formOpen}
        onOpenChange={setFormOpen}
        restaurant={editingRestaurant}
        loading={
          createMutation.isPending || updateMutation.isPending
        }
        onSubmit={handleSubmit}
      />

      <RestaurantDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        restaurant={deletingRestaurant}
        loading={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </div>
  )
}
