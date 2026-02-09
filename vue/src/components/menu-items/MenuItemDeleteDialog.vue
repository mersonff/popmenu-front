<script setup lang="ts">
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { MenuItem } from "@/types/api"

defineProps<{
  open: boolean
  menuItem: MenuItem | null
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: "update:open", value: boolean): void
  (e: "confirm"): void
}>()
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent class="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Remove Menu Item</DialogTitle>
        <DialogDescription>
          Are you sure you want to remove "{{ menuItem?.name }}" from this menu?
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button variant="outline" @click="emit('update:open', false)">Cancel</Button>
        <Button variant="destructive" :disabled="loading" @click="emit('confirm')">
          Remove
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
