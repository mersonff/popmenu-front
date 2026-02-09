import { useRef, useState, useEffect } from "react"
import { Upload, FileText, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ImportResults } from "./ImportResults"
import { useImport } from "@/hooks/use-import"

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

export function JsonImport() {
  const { importJob, isSubmitting, error, submitImport } = useImport()
  const [jsonText, setJsonText] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (importJob?.status === "completed" && importJob.result) {
      const data = importJob.result
      const parts = [`${data.created} created`, `${data.existing} existing`]
      if (data.restaurants_created) parts.unshift(`${data.restaurants_created} restaurants`)
      toast.success(`Import complete: ${parts.join(", ")}`)
    }
    if (importJob?.status === "failed") {
      toast.error(importJob.error_message || "Import failed")
    }
  }, [importJob?.status])

  function loadSample() {
    setJsonText(sampleJson)
  }

  function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => {
      setJsonText(e.target?.result as string)
    }
    reader.readAsText(file)
  }

  async function handleSubmit() {
    if (!jsonText.trim()) {
      toast.error("Please enter or upload JSON data")
      return
    }

    try {
      JSON.parse(jsonText)
    } catch {
      toast.error("Invalid JSON format")
      return
    }

    await submitImport(jsonText)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>JSON Data</Label>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={loadSample}>
              <FileText className="mr-2 h-4 w-4" />
              Load Sample
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="mr-2 h-4 w-4" />
              Upload File
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleFileUpload}
            />
          </div>
        </div>
        <Textarea
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          placeholder='{"restaurants": [...]}'
          rows={12}
          className="font-mono text-sm"
        />
        <Button
          disabled={!jsonText.trim() || isSubmitting}
          onClick={handleSubmit}
        >
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? "Importing..." : "Import"}
        </Button>
      </div>

      {isSubmitting && importJob && (
        <p className="text-sm text-muted-foreground">
          Status: {importJob.status}...
        </p>
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}

      {importJob?.status === "completed" && importJob.result && (
        <ImportResults result={importJob.result} />
      )}
    </div>
  )
}
