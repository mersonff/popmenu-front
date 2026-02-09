import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  fetchMenus,
  createMenu,
  updateMenu,
  deleteMenu,
} from "@/lib/api"
import type { MenuFormData } from "@/types/api"

export function useMenus(restaurantId: number) {
  return useQuery({
    queryKey: ["menus", restaurantId],
    queryFn: () => fetchMenus(restaurantId),
  })
}

export function useCreateMenu(restaurantId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: MenuFormData) => createMenu(restaurantId, data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["menus", restaurantId] }),
  })
}

export function useUpdateMenu(restaurantId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: MenuFormData }) =>
      updateMenu(restaurantId, id, data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["menus", restaurantId] }),
  })
}

export function useDeleteMenu(restaurantId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteMenu(restaurantId, id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["menus", restaurantId] }),
  })
}
