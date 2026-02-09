<script setup lang="ts">
import { computed } from "vue"
import { useRoute } from "vue-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

interface Crumb {
  label: string
  to?: string
}

const route = useRoute()

const crumbs = computed<Crumb[]>(() => {
  const result: Crumb[] = [{ label: "Restaurants", to: "/" }]

  if (route.name === "restaurant") {
    const id = route.params.id
    result.push({
      label: `Restaurant #${id}`,
      to: `/restaurants/${id}`,
    })
  }

  if (route.name === "import") {
    result.push({ label: "Import" })
  }

  return result
})
</script>

<template>
  <Breadcrumb>
    <BreadcrumbList>
      <template v-for="(crumb, i) in crumbs" :key="i">
        <BreadcrumbSeparator v-if="i > 0" />
        <BreadcrumbItem>
          <BreadcrumbLink v-if="crumb.to && i < crumbs.length - 1" as-child>
            <RouterLink :to="crumb.to">{{ crumb.label }}</RouterLink>
          </BreadcrumbLink>
          <BreadcrumbPage v-else>{{ crumb.label }}</BreadcrumbPage>
        </BreadcrumbItem>
      </template>
    </BreadcrumbList>
  </Breadcrumb>
</template>
