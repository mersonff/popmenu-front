<script setup lang="ts">
import { MapPin, Phone, MoreHorizontal, Pencil, Trash2 } from "lucide-vue-next"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Restaurant } from "@/types/api"

defineProps<{
  restaurant: Restaurant
}>()

const emit = defineEmits<{
  (e: "edit", restaurant: Restaurant): void
  (e: "delete", restaurant: Restaurant): void
}>()
</script>

<template>
  <RouterLink :to="`/restaurants/${restaurant.id}`" class="block">
    <Card class="transition-colors hover:border-primary/50 h-full">
      <CardHeader class="flex flex-row items-start justify-between space-y-0 pb-2">
        <CardTitle class="text-lg font-semibold">{{ restaurant.name }}</CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button
              variant="ghost"
              size="icon"
              class="h-8 w-8"
              @click.prevent
            >
              <MoreHorizontal class="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" @click.prevent>
            <DropdownMenuItem @click="emit('edit', restaurant)">
              <Pencil class="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              class="text-destructive"
              @click="emit('delete', restaurant)"
            >
              <Trash2 class="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent class="space-y-1">
        <p v-if="restaurant.address" class="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin class="h-3.5 w-3.5" />
          {{ restaurant.address }}
        </p>
        <p v-if="restaurant.phone" class="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone class="h-3.5 w-3.5" />
          {{ restaurant.phone }}
        </p>
        <p
          v-if="!restaurant.address && !restaurant.phone"
          class="text-sm text-muted-foreground"
        >
          No details added
        </p>
      </CardContent>
    </Card>
  </RouterLink>
</template>
