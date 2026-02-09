import { useMemo, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { UtensilsCrossed, Store, FileUp, Search } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { ThemeToggle } from "./ThemeToggle"
import { useRestaurants } from "@/hooks/use-restaurants"

const MAX_VISIBLE = 10

export function AppSidebar() {
  const { data: restaurants, isLoading } = useRestaurants()
  const params = useParams()
  const [search, setSearch] = useState("")
  const [showAll, setShowAll] = useState(false)

  const activeRestaurantId = params.id
    ? Number(params.id)
    : params.restaurantId
      ? Number(params.restaurantId)
      : null

  const filtered = useMemo(() => {
    if (!restaurants) return []
    const q = search.trim().toLowerCase()
    if (!q) return restaurants
    return restaurants.filter((r) =>
      r.name.toLowerCase().includes(q),
    )
  }, [restaurants, search])

  const visible = search.trim() || showAll ? filtered : filtered.slice(0, MAX_VISIBLE)
  const hasMore = !search.trim() && !showAll && filtered.length > MAX_VISIBLE

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
          <UtensilsCrossed className="h-6 w-6" />
          <span>Popmenu</span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Restaurants</SidebarGroupLabel>
          <SidebarGroupContent>
            {!isLoading && restaurants?.length ? (
              <div className="px-2 pb-2">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search..."
                    className="h-8 pl-8 text-sm"
                  />
                </div>
              </div>
            ) : null}
            <SidebarMenu>
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <SidebarMenuItem key={i}>
                    <Skeleton className="h-8 w-full" />
                  </SidebarMenuItem>
                ))
              ) : visible.length ? (
                <>
                  {visible.map((r) => (
                    <SidebarMenuItem key={r.id}>
                      <SidebarMenuButton
                        asChild
                        isActive={activeRestaurantId === r.id}
                      >
                        <Link to={`/restaurants/${r.id}`}>
                          <Store className="h-4 w-4" />
                          <span>{r.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                  {hasMore && (
                    <SidebarMenuItem>
                      <button
                        className="w-full px-2 py-1 text-xs text-muted-foreground hover:text-foreground text-left"
                        onClick={() => setShowAll(true)}
                      >
                        Show all {filtered.length} restaurants
                      </button>
                    </SidebarMenuItem>
                  )}
                </>
              ) : search.trim() ? (
                <SidebarMenuItem>
                  <p className="px-2 py-1 text-sm text-muted-foreground">
                    No matches
                  </p>
                </SidebarMenuItem>
              ) : (
                <SidebarMenuItem>
                  <p className="px-2 py-1 text-sm text-muted-foreground">
                    No restaurants yet
                  </p>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Actions</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/import">
                    <FileUp className="h-4 w-4" />
                    <span>Import JSON</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <ThemeToggle />
      </SidebarFooter>
    </Sidebar>
  )
}
