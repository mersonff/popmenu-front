import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query"
import {
  fetchMenus,
  createMenu,
  updateMenu,
  deleteMenu,
} from "@/lib/api"
import type { MenuFormData } from "@/types/api"
import type { Ref } from "vue"

export function useMenus(restaurantId: Ref<number>) {
  return useQuery({
    queryKey: ["menus", restaurantId],
    queryFn: () => fetchMenus(restaurantId.value),
  })
}

export function useCreateMenu(restaurantId: Ref<number>) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: MenuFormData) =>
      createMenu(restaurantId.value, data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["menus", restaurantId] }),
  })
}

export function useUpdateMenu(restaurantId: Ref<number>) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: MenuFormData }) =>
      updateMenu(restaurantId.value, id, data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["menus", restaurantId] }),
  })
}

export function useDeleteMenu(restaurantId: Ref<number>) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteMenu(restaurantId.value, id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["menus", restaurantId] }),
  })
}
