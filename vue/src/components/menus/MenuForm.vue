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
import { Switch } from "@/components/ui/switch"
import type { Menu, MenuFormData } from "@/types/api"

const props = defineProps<{
  open: boolean
  menu?: Menu | null
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: "update:open", value: boolean): void
  (e: "submit", data: MenuFormData): void
}>()

const form = ref<MenuFormData>({
  name: "",
  description: "",
  active: true,
})

watch(
  () => props.open,
  (open) => {
    if (open && props.menu) {
      form.value = {
        name: props.menu.name,
        description: props.menu.description || "",
        active: props.menu.active,
      }
    } else if (open) {
      form.value = { name: "", description: "", active: true }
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
        <DialogTitle>{{ menu ? "Edit" : "Create" }} Menu</DialogTitle>
        <DialogDescription>
          {{ menu ? "Update menu details." : "Add a new menu." }}
        </DialogDescription>
      </DialogHeader>
      <form class="space-y-4" @submit.prevent="handleSubmit">
        <div class="space-y-2">
          <Label for="name">Name *</Label>
          <Input id="name" v-model="form.name" placeholder="Menu name" required />
        </div>
        <div class="space-y-2">
          <Label for="description">Description</Label>
          <Textarea
            id="description"
            v-model="form.description"
            placeholder="Menu description"
            rows="3"
          />
        </div>
        <div class="flex items-center gap-2">
          <Switch id="active" :checked="form.active" @update:checked="form.active = $event" />
          <Label for="active">Active</Label>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" @click="emit('update:open', false)">
            Cancel
          </Button>
          <Button type="submit" :disabled="!form.name || loading">
            {{ menu ? "Save" : "Create" }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
