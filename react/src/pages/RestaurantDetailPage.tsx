import { useParams } from "react-router-dom"
import { MapPin, Phone } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import { MenuList } from "@/components/menus/MenuList"
import { useRestaurant } from "@/hooks/use-restaurants"

export function RestaurantDetailPage() {
  const { id } = useParams<{ id: string }>()
  const restaurantId = Number(id)
  const { data: restaurant, isLoading } = useRestaurant(restaurantId)

  return (
    <div className="space-y-6">
      {isLoading ? (
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-48" />
        </div>
      ) : restaurant ? (
        <div>
          <h1 className="text-2xl font-bold">{restaurant.name}</h1>
          <div className="mt-1 flex flex-wrap gap-4 text-sm text-muted-foreground">
            {restaurant.address && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {restaurant.address}
              </span>
            )}
            {restaurant.phone && (
              <span className="flex items-center gap-1">
                <Phone className="h-3.5 w-3.5" />
                {restaurant.phone}
              </span>
            )}
          </div>
        </div>
      ) : null}

      <Separator />

      {!isLoading && <MenuList restaurantId={restaurantId} />}
    </div>
  )
}
