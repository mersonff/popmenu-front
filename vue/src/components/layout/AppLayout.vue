<script setup lang="ts">
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import Breadcrumbs from "./Breadcrumbs.vue"
</script>

<template>
  <SidebarInset>
    <header class="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger class="-ml-1" />
      <Separator orientation="vertical" class="mr-2 h-4!" />
      <Breadcrumbs />
    </header>
    <main class="flex-1 p-6">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="$route.path" />
        </Transition>
      </RouterView>
    </main>
  </SidebarInset>
</template>
