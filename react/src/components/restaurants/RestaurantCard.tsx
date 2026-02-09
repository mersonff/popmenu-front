import { Link } from "react-router-dom"
import { MapPin, Phone, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Restaurant } from "@/types/api"

interface Props {
  restaurant: Restaurant
  onEdit: (restaurant: Restaurant) => void
  onDelete: (restaurant: Restaurant) => void
}

export function RestaurantCard({ restaurant, onEdit, onDelete }: Props) {
  return (
    <Link to={`/restaurants/${restaurant.id}`} className="block">
      <Card className="transition-colors hover:border-primary/50 h-full">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
          <CardTitle className="text-lg font-semibold">
            {restaurant.name}
          </CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={(e) => e.preventDefault()}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              onClick={(e) => e.preventDefault()}
            >
              <DropdownMenuItem onClick={() => onEdit(restaurant)}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => onDelete(restaurant)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>
        <CardContent className="space-y-1">
          {restaurant.address && (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              {restaurant.address}
            </p>
          )}
          {restaurant.phone && (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="h-3.5 w-3.5" />
              {restaurant.phone}
            </p>
          )}
          {!restaurant.address && !restaurant.phone && (
            <p className="text-sm text-muted-foreground">No details added</p>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
