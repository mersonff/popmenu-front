import { useState, useRef, useEffect, useCallback } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { createImport, fetchImportStatus } from "@/lib/api"
import type { ImportJob } from "@/types/api"

export function useImport() {
  const queryClient = useQueryClient()
  const [importJob, setImportJob] = useState<ImportJob | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current)
      pollRef.current = null
    }
  }, [])

  useEffect(() => stopPolling, [stopPolling])

  const submitImport = useCallback(async (payload: string) => {
    setError(null)
    setImportJob(null)
    setIsSubmitting(true)

    try {
      const job = await createImport(payload)
      setImportJob(job)

      pollRef.current = setInterval(async () => {
        try {
          const updated = await fetchImportStatus(job.id)
          setImportJob(updated)

          if (updated.status === "completed" || updated.status === "failed") {
            stopPolling()
            setIsSubmitting(false)

            if (updated.status === "completed") {
              queryClient.invalidateQueries({ queryKey: ["restaurants"] })
            }
            if (updated.status === "failed") {
              setError(updated.error_message || "Import failed")
            }
          }
        } catch (err) {
          stopPolling()
          setIsSubmitting(false)
          setError((err as Error).message)
        }
      }, 1000)
    } catch (err) {
      setIsSubmitting(false)
      setError((err as Error).message)
    }
  }, [queryClient, stopPolling])

  return { importJob, isSubmitting, error, submitImport }
}
