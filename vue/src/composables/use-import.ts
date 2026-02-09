import { ref, onUnmounted } from "vue"
import { useQueryClient } from "@tanstack/vue-query"
import { createImport, fetchImportStatus } from "@/lib/api"
import type { ImportJob } from "@/types/api"

export function useImport() {
  const queryClient = useQueryClient()
  const importJob = ref<ImportJob | null>(null)
  const isSubmitting = ref(false)
  const error = ref<string | null>(null)

  let pollTimer: ReturnType<typeof setInterval> | null = null

  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer)
      pollTimer = null
    }
  }

  async function poll(id: number) {
    try {
      const job = await fetchImportStatus(id)
      importJob.value = job

      if (job.status === "completed" || job.status === "failed") {
        stopPolling()
        isSubmitting.value = false

        if (job.status === "completed") {
          queryClient.invalidateQueries({ queryKey: ["restaurants"] })
        }
        if (job.status === "failed") {
          error.value = job.error_message || "Import failed"
        }
      }
    } catch (err) {
      stopPolling()
      isSubmitting.value = false
      error.value = (err as Error).message
    }
  }

  async function submitImport(payload: string) {
    error.value = null
    importJob.value = null
    isSubmitting.value = true

    try {
      const job = await createImport(payload)
      importJob.value = job
      pollTimer = setInterval(() => poll(job.id), 1000)
    } catch (err) {
      isSubmitting.value = false
      error.value = (err as Error).message
    }
  }

  onUnmounted(stopPolling)

  return { importJob, isSubmitting, error, submitImport }
}
