import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query"
import {
  fetchMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "@/lib/api"
import type { MenuItemFormData } from "@/types/api"
import type { Ref } from "vue"

export function useMenuItems(
  restaurantId: Ref<number>,
  menuId: Ref<number>,
) {
  return useQuery({
    queryKey: ["menuItems", restaurantId, menuId],
    queryFn: () => fetchMenuItems(restaurantId.value, menuId.value),
  })
}

export function useCreateMenuItem(
  restaurantId: Ref<number>,
  menuId: Ref<number>,
) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: MenuItemFormData) =>
      createMenuItem(restaurantId.value, menuId.value, data),
    onSuccess: () =>
      qc.invalidateQueries({
        queryKey: ["menuItems", restaurantId, menuId],
      }),
  })
}

export function useUpdateMenuItem(
  restaurantId: Ref<number>,
  menuId: Ref<number>,
) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: MenuItemFormData }) =>
      updateMenuItem(restaurantId.value, menuId.value, id, data),
    onSuccess: () =>
      qc.invalidateQueries({
        queryKey: ["menuItems", restaurantId, menuId],
      }),
  })
}

export function useDeleteMenuItem(
  restaurantId: Ref<number>,
  menuId: Ref<number>,
) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) =>
      deleteMenuItem(restaurantId.value, menuId.value, id),
    onSuccess: () =>
      qc.invalidateQueries({
        queryKey: ["menuItems", restaurantId, menuId],
      }),
  })
}
