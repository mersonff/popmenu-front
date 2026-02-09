import { Outlet, useLocation } from "react-router-dom"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumbs } from "./Breadcrumbs"

export function AppLayout() {
  const location = useLocation()

  return (
    <SidebarInset>
      <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 !h-4" />
        <Breadcrumbs />
      </header>
      <main className="flex-1 p-6">
        <div key={location.pathname} className="animate-page-enter">
          <Outlet />
        </div>
      </main>
    </SidebarInset>
  )
}
