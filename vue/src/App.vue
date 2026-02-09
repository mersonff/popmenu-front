<script setup lang="ts">
import { SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import AppSidebar from "@/components/layout/AppSidebar.vue"
import AppLayout from "@/components/layout/AppLayout.vue"
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <AppLayout />
  </SidebarProvider>
  <Toaster />
</template>
