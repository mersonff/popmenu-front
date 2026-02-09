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
import type { Restaurant, RestaurantFormData } from "@/types/api"

const props = defineProps<{
  open: boolean
  restaurant?: Restaurant | null
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: "update:open", value: boolean): void
  (e: "submit", data: RestaurantFormData): void
}>()

const form = ref<RestaurantFormData>({
  name: "",
  address: "",
  phone: "",
})

watch(
  () => props.open,
  (open) => {
    if (open && props.restaurant) {
      form.value = {
        name: props.restaurant.name,
        address: props.restaurant.address || "",
        phone: props.restaurant.phone || "",
      }
    } else if (open) {
      form.value = { name: "", address: "", phone: "" }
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
        <DialogTitle>{{ restaurant ? "Edit" : "Create" }} Restaurant</DialogTitle>
        <DialogDescription>
          {{ restaurant ? "Update restaurant details." : "Add a new restaurant." }}
        </DialogDescription>
      </DialogHeader>
      <form class="space-y-4" @submit.prevent="handleSubmit">
        <div class="space-y-2">
          <Label for="name">Name *</Label>
          <Input id="name" v-model="form.name" placeholder="Restaurant name" required />
        </div>
        <div class="space-y-2">
          <Label for="address">Address</Label>
          <Input id="address" v-model="form.address" placeholder="123 Main St" />
        </div>
        <div class="space-y-2">
          <Label for="phone">Phone</Label>
          <Input id="phone" v-model="form.phone" placeholder="555-1234" />
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" @click="emit('update:open', false)">
            Cancel
          </Button>
          <Button type="submit" :disabled="!form.name || loading">
            {{ restaurant ? "Save" : "Create" }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
