<script setup lang="ts">
import { ref } from "vue"
import type { Ref } from "vue"
import { Plus, Pencil, Trash2, BookOpen } from "lucide-vue-next"
import { toast } from "vue-sonner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import MenuForm from "./MenuForm.vue"
import MenuDeleteDialog from "./MenuDeleteDialog.vue"
import MenuItemList from "@/components/menu-items/MenuItemList.vue"
import {
  useMenus,
  useCreateMenu,
  useUpdateMenu,
  useDeleteMenu,
} from "@/composables/use-menus"
import type { Menu, MenuFormData } from "@/types/api"

const props = defineProps<{
  restaurantId: number
}>()

const restaurantIdRef = ref(props.restaurantId) as Ref<number>
const { data: menus, isLoading } = useMenus(restaurantIdRef)
const createMutation = useCreateMenu(restaurantIdRef)
const updateMutation = useUpdateMenu(restaurantIdRef)
const deleteMutation = useDeleteMenu(restaurantIdRef)

const formOpen = ref(false)
const editingMenu = ref<Menu | null>(null)
const deleteOpen = ref(false)
const deletingMenu = ref<Menu | null>(null)

function openCreate() {
  editingMenu.value = null
  formOpen.value = true
}

function openEdit(m: Menu) {
  editingMenu.value = m
  formOpen.value = true
}

function openDelete(m: Menu) {
  deletingMenu.value = m
  deleteOpen.value = true
}

async function handleSubmit(data: MenuFormData) {
  try {
    if (editingMenu.value) {
      await updateMutation.mutateAsync({ id: editingMenu.value.id, data })
      toast.success("Menu updated")
    } else {
      await createMutation.mutateAsync(data)
      toast.success("Menu created")
    }
    formOpen.value = false
  } catch (err) {
    toast.error((err as Error).message)
  }
}

async function handleDelete() {
  if (!deletingMenu.value) return
  try {
    await deleteMutation.mutateAsync(deletingMenu.value.id)
    toast.success("Menu deleted")
    deleteOpen.value = false
  } catch (err) {
    toast.error((err as Error).message)
  }
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-semibold">Menus</h2>
      <Button size="sm" @click="openCreate">
        <Plus class="mr-2 h-4 w-4" />
        New Menu
      </Button>
    </div>

    <!-- Loading -->
    <div v-if="isLoading" class="space-y-2">
      <Skeleton v-for="i in 3" :key="i" class="h-12 w-full" />
    </div>

    <!-- Empty state -->
    <div
      v-else-if="!menus?.length"
      class="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center"
    >
      <BookOpen class="h-10 w-10 text-muted-foreground" />
      <h3 class="mt-3 text-base font-semibold">No menus yet</h3>
      <p class="mt-1 text-sm text-muted-foreground">Create your first menu.</p>
      <Button size="sm" class="mt-3" @click="openCreate">
        <Plus class="mr-2 h-4 w-4" />
        Create Menu
      </Button>
    </div>

    <!-- Accordion -->
    <Accordion v-else type="multiple" class="rounded-lg border">
      <AccordionItem v-for="m in menus" :key="m.id" :value="String(m.id)">
        <AccordionTrigger class="px-4 hover:no-underline">
          <div class="flex items-center gap-3">
            <span class="font-medium">{{ m.name }}</span>
            <Badge :variant="m.active ? 'default' : 'secondary'" class="text-xs">
              {{ m.active ? "Active" : "Inactive" }}
            </Badge>
            <span v-if="m.description" class="text-sm text-muted-foreground hidden sm:inline">
              {{ m.description }}
            </span>
          </div>
          <div class="flex items-center gap-1 mr-2" @click.stop>
            <Button variant="ghost" size="icon" class="h-8 w-8" @click="openEdit(m)">
              <Pencil class="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" class="h-8 w-8" @click="openDelete(m)">
              <Trash2 class="h-4 w-4" />
            </Button>
          </div>
        </AccordionTrigger>
        <AccordionContent class="px-4">
          <MenuItemList :restaurant-id="restaurantId" :menu-id="m.id" />
        </AccordionContent>
      </AccordionItem>
    </Accordion>

    <MenuForm
      :open="formOpen"
      :menu="editingMenu"
      :loading="createMutation.isPending.value || updateMutation.isPending.value"
      @update:open="formOpen = $event"
      @submit="handleSubmit"
    />

    <MenuDeleteDialog
      :open="deleteOpen"
      :menu="deletingMenu"
      :loading="deleteMutation.isPending.value"
      @update:open="deleteOpen = $event"
      @confirm="handleDelete"
    />
  </div>
</template>
