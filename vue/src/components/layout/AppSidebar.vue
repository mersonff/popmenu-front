<script setup lang="ts">
import { ref, computed } from "vue"
import { useRoute } from "vue-router"
import { UtensilsCrossed, Store, FileUp, Search } from "lucide-vue-next"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import ThemeToggle from "./ThemeToggle.vue"
import { useRestaurants } from "@/composables/use-restaurants"

const MAX_VISIBLE = 10

const { data: restaurants, isLoading } = useRestaurants()
const route = useRoute()
const search = ref("")
const showAll = ref(false)

const activeRestaurantId = computed(() => {
  const id = route.params.id || route.params.restaurantId
  return id ? Number(id) : null
})

const filtered = computed(() => {
  if (!restaurants.value) return []
  const q = search.value.trim().toLowerCase()
  if (!q) return restaurants.value
  return restaurants.value.filter((r) =>
    r.name.toLowerCase().includes(q),
  )
})

const visible = computed(() => {
  if (showAll.value || search.value.trim()) return filtered.value
  return filtered.value.slice(0, MAX_VISIBLE)
})

const hasMore = computed(() => {
  return !search.value.trim() && !showAll.value && filtered.value.length > MAX_VISIBLE
})
</script>

<template>
  <Sidebar>
    <SidebarHeader class="p-4">
      <RouterLink to="/" class="flex items-center gap-2 font-semibold text-lg">
        <UtensilsCrossed class="h-6 w-6" />
        <span>Popmenu</span>
      </RouterLink>
    </SidebarHeader>

    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Restaurants</SidebarGroupLabel>
        <SidebarGroupContent>
          <div v-if="!isLoading && restaurants?.length" class="px-2 pb-2">
            <div class="relative">
              <Search class="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                v-model="search"
                placeholder="Search..."
                class="h-8 pl-8 text-sm"
              />
            </div>
          </div>
          <SidebarMenu>
            <template v-if="isLoading">
              <SidebarMenuItem v-for="i in 3" :key="i">
                <Skeleton class="h-8 w-full" />
              </SidebarMenuItem>
            </template>
            <template v-else-if="visible.length">
              <SidebarMenuItem v-for="r in visible" :key="r.id">
                <SidebarMenuButton
                  as-child
                  :is-active="activeRestaurantId === r.id"
                >
                  <RouterLink :to="`/restaurants/${r.id}`">
                    <Store class="h-4 w-4" />
                    <span>{{ r.name }}</span>
                  </RouterLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem v-if="hasMore">
                <button
                  class="w-full px-2 py-1 text-xs text-muted-foreground hover:text-foreground text-left"
                  @click="showAll = true"
                >
                  Show all {{ filtered.length }} restaurants
                </button>
              </SidebarMenuItem>
            </template>
            <SidebarMenuItem v-else-if="search.trim()">
              <p class="px-2 py-1 text-sm text-muted-foreground">
                No matches
              </p>
            </SidebarMenuItem>
            <SidebarMenuItem v-else>
              <p class="px-2 py-1 text-sm text-muted-foreground">
                No restaurants yet
              </p>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupLabel>Actions</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton as-child>
                <RouterLink to="/import">
                  <FileUp class="h-4 w-4" />
                  <span>Import JSON</span>
                </RouterLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>

    <SidebarFooter class="p-2">
      <ThemeToggle />
    </SidebarFooter>
  </Sidebar>
</template>
