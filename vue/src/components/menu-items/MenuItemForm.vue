<script setup lang="ts">
import { ref, watch } from "vue"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { MenuItem, MenuItemFormData } from "@/types/api"

const props = defineProps<{
  open: boolean
  menuItem?: MenuItem | null
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: "update:open", value: boolean): void
  (e: "submit", data: MenuItemFormData): void
}>()

const form = ref<MenuItemFormData>({
  name: "",
  description: "",
  price: "",
})

watch(
  () => props.open,
  (open) => {
    if (open && props.menuItem) {
      form.value = {
        name: props.menuItem.name,
        description: props.menuItem.description,
        price: props.menuItem.price,
      }
    } else if (open) {
      form.value = { name: "", description: "", price: "" }
    }
  },
)

function handleSubmit() {
  emit("submit", { ...form.value })
}
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent class="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>{{ menuItem ? "Edit" : "Add" }} Menu Item</DialogTitle>
        <DialogDescription>
          {{ menuItem ? "Update item details." : "Add a new menu item." }}
        </DialogDescription>
      </DialogHeader>
      <form class="space-y-4" @submit.prevent="handleSubmit">
        <div class="space-y-2">
          <Label for="name">Name *</Label>
          <Input id="name" v-model="form.name" placeholder="Item name" required />
        </div>
        <div class="space-y-2">
          <Label for="description">Description *</Label>
          <Textarea
            id="description"
            v-model="form.description"
            placeholder="Item description"
            rows="3"
            required
          />
        </div>
        <div class="space-y-2">
          <Label for="price">Price *</Label>
          <Input
            id="price"
            v-model="form.price"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            required
          />
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" @click="emit('update:open', false)">
            Cancel
          </Button>
          <Button type="submit" :disabled="!form.name || !form.description || !form.price || loading">
            {{ menuItem ? "Save" : "Add" }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
