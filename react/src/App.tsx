import { Routes, Route } from "react-router-dom"
import { Toaster } from "@/components/ui/sonner"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { AppLayout } from "@/components/layout/AppLayout"
import { RestaurantsPage } from "@/pages/RestaurantsPage"
import { RestaurantDetailPage } from "@/pages/RestaurantDetailPage"
import { FullImportPage } from "@/pages/FullImportPage"

function App() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<RestaurantsPage />} />
          <Route path="/restaurants/:id" element={<RestaurantDetailPage />} />
          <Route path="/import" element={<FullImportPage />} />
        </Route>
      </Routes>
      <Toaster />
    </SidebarProvider>
  )
}

export default App
