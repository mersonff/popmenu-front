<script setup lang="ts">
import { ref } from "vue"
import type { Ref } from "vue"
import { Plus, Pencil, Trash2, UtensilsCrossed } from "lucide-vue-next"
import { toast } from "vue-sonner"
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
import MenuItemForm from "./MenuItemForm.vue"
import MenuItemDeleteDialog from "./MenuItemDeleteDialog.vue"
import {
  useMenuItems,
  useCreateMenuItem,
  useUpdateMenuItem,
  useDeleteMenuItem,
} from "@/composables/use-menu-items"
import type { MenuItem, MenuItemFormData } from "@/types/api"

const props = defineProps<{
  restaurantId: number
  menuId: number
}>()

const restaurantIdRef = ref(props.restaurantId) as Ref<number>
const menuIdRef = ref(props.menuId) as Ref<number>

const { data: items, isLoading } = useMenuItems(restaurantIdRef, menuIdRef)
const createMutation = useCreateMenuItem(restaurantIdRef, menuIdRef)
const updateMutation = useUpdateMenuItem(restaurantIdRef, menuIdRef)
const deleteMutation = useDeleteMenuItem(restaurantIdRef, menuIdRef)

const formOpen = ref(false)
const editingItem = ref<MenuItem | null>(null)
const deleteOpen = ref(false)
const deletingItem = ref<MenuItem | null>(null)

function openCreate() {
  editingItem.value = null
  formOpen.value = true
}

function openEdit(item: MenuItem) {
  editingItem.value = item
  formOpen.value = true
}

function openDelete(item: MenuItem) {
  deletingItem.value = item
  deleteOpen.value = true
}

function formatPrice(price: string) {
  return `$${Number(price).toFixed(2)}`
}

async function handleSubmit(data: MenuItemFormData) {
  try {
    if (editingItem.value) {
      await updateMutation.mutateAsync({ id: editingItem.value.id, data })
      toast.success("Menu item updated")
    } else {
      await createMutation.mutateAsync(data)
      toast.success("Menu item added")
    }
    formOpen.value = false
  } catch (err) {
    toast.error((err as Error).message)
  }
}

async function handleDelete() {
  if (!deletingItem.value) return
  try {
    await deleteMutation.mutateAsync(deletingItem.value.id)
    toast.success("Menu item removed")
    deleteOpen.value = false
  } catch (err) {
    toast.error((err as Error).message)
  }
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-semibold">Menu Items</h2>
      <Button size="sm" @click="openCreate">
        <Plus class="mr-2 h-4 w-4" />
        Add Item
      </Button>
    </div>

    <!-- Loading -->
    <div v-if="isLoading" class="space-y-2">
      <Skeleton v-for="i in 3" :key="i" class="h-12 w-full" />
    </div>

    <!-- Empty state -->
    <div
      v-else-if="!items?.length"
      class="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center"
    >
      <UtensilsCrossed class="h-10 w-10 text-muted-foreground" />
      <h3 class="mt-3 text-base font-semibold">No items yet</h3>
      <p class="mt-1 text-sm text-muted-foreground">Add your first menu item.</p>
      <Button size="sm" class="mt-3" @click="openCreate">
        <Plus class="mr-2 h-4 w-4" />
        Add Item
      </Button>
    </div>

    <!-- Table -->
    <Table v-else>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Description</TableHead>
          <TableHead class="text-right">Price</TableHead>
          <TableHead class="w-24 text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="item in items" :key="item.id">
          <TableCell class="font-medium">{{ item.name }}</TableCell>
          <TableCell class="text-muted-foreground max-w-xs truncate">
            {{ item.description }}
          </TableCell>
          <TableCell class="text-right font-mono">
            {{ formatPrice(item.price) }}
          </TableCell>
          <TableCell class="text-right">
            <div class="flex justify-end gap-1">
              <Button variant="ghost" size="icon" class="h-8 w-8" @click="openEdit(item)">
                <Pencil class="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" class="h-8 w-8" @click="openDelete(item)">
                <Trash2 class="h-4 w-4" />
              </Button>
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>

    <MenuItemForm
      :open="formOpen"
      :menu-item="editingItem"
      :loading="createMutation.isPending.value || updateMutation.isPending.value"
      @update:open="formOpen = $event"
      @submit="handleSubmit"
    />

    <MenuItemDeleteDialog
      :open="deleteOpen"
      :menu-item="deletingItem"
      :loading="deleteMutation.isPending.value"
      @update:open="deleteOpen = $event"
      @confirm="handleDelete"
    />
  </div>
</template>
