<script setup lang="ts">
import { ref, watch } from "vue"
import { Upload, FileText, Loader2 } from "lucide-vue-next"
import { toast } from "vue-sonner"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import ImportResults from "./ImportResults.vue"
import { useImport } from "@/composables/use-import"

const { importJob, isSubmitting, error, submitImport } = useImport()
const jsonText = ref("")

const sampleJson = JSON.stringify(
  {
    restaurants: [
      {
        name: "Poppo's Cafe",
        menus: [
          {
            name: "Lunch",
            menu_items: [
              { name: "Burger", price: 9.0 },
              { name: "Fries", price: 4.5 },
            ],
          },
        ],
      },
      {
        name: "Casa del Poppo",
        menus: [
          {
            name: "Dinner",
            dishes: [
              { name: "Chicken Wings", price: 9.0 },
              { name: "Steak", price: 25.0 },
            ],
          },
        ],
      },
    ],
  },
  null,
  2,
)

function loadSample() {
  jsonText.value = sampleJson
}

function handleFileUpload(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    jsonText.value = e.target?.result as string
  }
  reader.readAsText(file)
}

async function handleSubmit() {
  if (!jsonText.value.trim()) {
    toast.error("Please enter or upload JSON data")
    return
  }

  try {
    JSON.parse(jsonText.value)
  } catch {
    toast.error("Invalid JSON format")
    return
  }

  await submitImport(jsonText.value)
}

watch(() => importJob.value?.status, (status) => {
  if (status === "completed" && importJob.value?.result) {
    const data = importJob.value.result
    const parts = [`${data.created} created`, `${data.existing} existing`]
    if (data.restaurants_created) parts.unshift(`${data.restaurants_created} restaurants`)
    toast.success(`Import complete: ${parts.join(", ")}`)
  }
  if (status === "failed") {
    toast.error(importJob.value?.error_message || "Import failed")
  }
})
</script>

<template>
  <div class="space-y-6">
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <Label>JSON Data</Label>
        <div class="flex gap-2">
          <Button variant="outline" size="sm" @click="loadSample">
            <FileText class="mr-2 h-4 w-4" />
            Load Sample
          </Button>
          <Button variant="outline" size="sm" as="label" class="cursor-pointer">
            <Upload class="mr-2 h-4 w-4" />
            Upload File
            <input type="file" accept=".json" class="hidden" @change="handleFileUpload" />
          </Button>
        </div>
      </div>
      <Textarea
        v-model="jsonText"
        placeholder='{"restaurants": [...]}'
        rows="12"
        class="font-mono text-sm"
      />
      <Button
        :disabled="!jsonText.trim() || isSubmitting"
        @click="handleSubmit"
      >
        <Loader2 v-if="isSubmitting" class="mr-2 h-4 w-4 animate-spin" />
        {{ isSubmitting ? "Importing..." : "Import" }}
      </Button>
    </div>

    <div v-if="isSubmitting && importJob" class="text-sm text-muted-foreground">
      Status: {{ importJob.status }}...
    </div>

    <div v-if="error" class="text-sm text-destructive">
      {{ error }}
    </div>

    <ImportResults v-if="importJob?.status === 'completed' && importJob.result" :result="importJob.result" />
  </div>
</template>
