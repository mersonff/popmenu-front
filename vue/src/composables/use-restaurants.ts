import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query"
import {
  fetchRestaurants,
  fetchRestaurant,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from "@/lib/api"
import type { RestaurantFormData } from "@/types/api"
import type { Ref } from "vue"

export function useRestaurants() {
  return useQuery({
    queryKey: ["restaurants"],
    queryFn: fetchRestaurants,
  })
}

export function useRestaurant(id: Ref<number>) {
  return useQuery({
    queryKey: ["restaurants", id],
    queryFn: () => fetchRestaurant(id.value),
  })
}

export function useCreateRestaurant() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: RestaurantFormData) => createRestaurant(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["restaurants"] }),
  })
}

export function useUpdateRestaurant() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: RestaurantFormData }) =>
      updateRestaurant(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["restaurants"] }),
  })
}

export function useDeleteRestaurant() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteRestaurant(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["restaurants"] }),
  })
}
