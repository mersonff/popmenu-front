<script setup lang="ts">
import { ref } from "vue"
import { Plus, Store } from "lucide-vue-next"
import { toast } from "vue-sonner"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import RestaurantCard from "./RestaurantCard.vue"
import RestaurantForm from "./RestaurantForm.vue"
import RestaurantDeleteDialog from "./RestaurantDeleteDialog.vue"
import {
  useRestaurants,
  useCreateRestaurant,
  useUpdateRestaurant,
  useDeleteRestaurant,
} from "@/composables/use-restaurants"
import type { Restaurant, RestaurantFormData } from "@/types/api"

const { data: restaurants, isLoading } = useRestaurants()
const createMutation = useCreateRestaurant()
const updateMutation = useUpdateRestaurant()
const deleteMutation = useDeleteRestaurant()

const formOpen = ref(false)
const editingRestaurant = ref<Restaurant | null>(null)
const deleteOpen = ref(false)
const deletingRestaurant = ref<Restaurant | null>(null)

function openCreate() {
  editingRestaurant.value = null
  formOpen.value = true
}

function openEdit(r: Restaurant) {
  editingRestaurant.value = r
  formOpen.value = true
}

function openDelete(r: Restaurant) {
  deletingRestaurant.value = r
  deleteOpen.value = true
}

async function handleSubmit(data: RestaurantFormData) {
  try {
    if (editingRestaurant.value) {
      await updateMutation.mutateAsync({ id: editingRestaurant.value.id, data })
      toast.success("Restaurant updated")
    } else {
      await createMutation.mutateAsync(data)
      toast.success("Restaurant created")
    }
    formOpen.value = false
  } catch (err) {
    toast.error((err as Error).message)
  }
}

async function handleDelete() {
  if (!deletingRestaurant.value) return
  try {
    await deleteMutation.mutateAsync(deletingRestaurant.value.id)
    toast.success("Restaurant deleted")
    deleteOpen.value = false
  } catch (err) {
    toast.error((err as Error).message)
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">Restaurants</h1>
      <Button @click="openCreate">
        <Plus class="mr-2 h-4 w-4" />
        New Restaurant
      </Button>
    </div>

    <!-- Loading -->
    <div v-if="isLoading" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Skeleton v-for="i in 6" :key="i" class="h-36 rounded-xl" />
    </div>

    <!-- Empty state -->
    <div
      v-else-if="!restaurants?.length"
      class="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center"
    >
      <Store class="h-12 w-12 text-muted-foreground" />
      <h2 class="mt-4 text-lg font-semibold">No restaurants yet</h2>
      <p class="mt-1 text-sm text-muted-foreground">
        Get started by creating your first restaurant.
      </p>
      <Button class="mt-4" @click="openCreate">
        <Plus class="mr-2 h-4 w-4" />
        Create Restaurant
      </Button>
    </div>

    <!-- Card grid -->
    <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <RestaurantCard
        v-for="r in restaurants"
        :key="r.id"
        :restaurant="r"
        @edit="openEdit"
        @delete="openDelete"
      />
    </div>

    <RestaurantForm
      :open="formOpen"
      :restaurant="editingRestaurant"
      :loading="createMutation.isPending.value || updateMutation.isPending.value"
      @update:open="formOpen = $event"
      @submit="handleSubmit"
    />

    <RestaurantDeleteDialog
      :open="deleteOpen"
      :restaurant="deletingRestaurant"
      :loading="deleteMutation.isPending.value"
      @update:open="deleteOpen = $event"
      @confirm="handleDelete"
    />
  </div>
</template>
