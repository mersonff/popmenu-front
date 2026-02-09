import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  fetchMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "@/lib/api"
import type { MenuItemFormData } from "@/types/api"

export function useMenuItems(restaurantId: number, menuId: number) {
  return useQuery({
    queryKey: ["menuItems", restaurantId, menuId],
    queryFn: () => fetchMenuItems(restaurantId, menuId),
  })
}

export function useCreateMenuItem(restaurantId: number, menuId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: MenuItemFormData) =>
      createMenuItem(restaurantId, menuId, data),
    onSuccess: () =>
      qc.invalidateQueries({
        queryKey: ["menuItems", restaurantId, menuId],
      }),
  })
}

export function useUpdateMenuItem(restaurantId: number, menuId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: MenuItemFormData }) =>
      updateMenuItem(restaurantId, menuId, id, data),
    onSuccess: () =>
      qc.invalidateQueries({
        queryKey: ["menuItems", restaurantId, menuId],
      }),
  })
}

export function useDeleteMenuItem(restaurantId: number, menuId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) =>
      deleteMenuItem(restaurantId, menuId, id),
    onSuccess: () =>
      qc.invalidateQueries({
        queryKey: ["menuItems", restaurantId, menuId],
      }),
  })
}
