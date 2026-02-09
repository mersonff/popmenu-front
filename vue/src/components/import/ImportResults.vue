<script setup lang="ts">
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { ImportResult } from "@/types/api"

const { result } = defineProps<{
  result: ImportResult
}>()

function statusVariant(status: string) {
  if (status === "created") return "default" as const
  if (status === "existing") return "secondary" as const
  return "destructive" as const
}
</script>

<template>
  <div class="space-y-6">
    <div class="grid gap-4" :class="result.restaurants_created != null ? 'sm:grid-cols-5' : 'sm:grid-cols-4'">
      <Card v-if="result.restaurants_created != null">
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-muted-foreground">Restaurants</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-2xl font-bold text-blue-600">{{ result.restaurants_created }}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-muted-foreground">Total</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-2xl font-bold">{{ result.total }}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-muted-foreground">Created</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-2xl font-bold text-green-600">{{ result.created }}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-muted-foreground">Existing</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-2xl font-bold text-muted-foreground">{{ result.existing }}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-muted-foreground">Failed</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-2xl font-bold text-destructive">{{ result.failed }}</p>
        </CardContent>
      </Card>
    </div>

    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Item Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Error</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="(item, i) in result.items" :key="i">
          <TableCell class="font-medium">{{ item.name }}</TableCell>
          <TableCell>
            <Badge :variant="statusVariant(item.status)">
              {{ item.status }}
            </Badge>
          </TableCell>
          <TableCell class="text-muted-foreground">
            {{ item.error || "\u2014" }}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>
</template>
