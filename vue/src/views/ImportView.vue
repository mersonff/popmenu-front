<script setup lang="ts">
import JsonImport from "@/components/import/JsonImport.vue"
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold">Import JSON</h1>
    <p class="text-sm text-muted-foreground">
      Import restaurants, menus, and menu items from a JSON file.
    </p>
    <JsonImport />
  </div>
</template>
