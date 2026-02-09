import { JsonImport } from "@/components/import/JsonImport"

export function FullImportPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Import JSON</h1>
      <p className="text-sm text-muted-foreground">
        Import restaurants, menus, and menu items from a JSON file.
      </p>
      <JsonImport />
    </div>
  )
}
