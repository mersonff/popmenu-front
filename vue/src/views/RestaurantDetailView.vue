<script setup lang="ts">
import { computed } from "vue"
import { useRoute } from "vue-router"
import { MapPin, Phone } from "lucide-vue-next"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import MenuList from "@/components/menus/MenuList.vue"
import { useRestaurant } from "@/composables/use-restaurants"

const route = useRoute()
const id = computed(() => Number(route.params.id))
const { data: restaurant, isLoading } = useRestaurant(id)
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div v-if="isLoading" class="space-y-2">
      <Skeleton class="h-8 w-64" />
      <Skeleton class="h-4 w-48" />
    </div>
    <div v-else-if="restaurant">
      <h1 class="text-2xl font-bold">{{ restaurant.name }}</h1>
      <div class="mt-1 flex flex-wrap gap-4 text-sm text-muted-foreground">
        <span v-if="restaurant.address" class="flex items-center gap-1">
          <MapPin class="h-3.5 w-3.5" />
          {{ restaurant.address }}
        </span>
        <span v-if="restaurant.phone" class="flex items-center gap-1">
          <Phone class="h-3.5 w-3.5" />
          {{ restaurant.phone }}
        </span>
      </div>
    </div>

    <Separator />

    <MenuList v-if="!isLoading" :restaurant-id="id" />
  </div>
</template>
