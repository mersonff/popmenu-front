import { Link, useParams, useLocation } from "react-router-dom"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

interface Crumb {
  label: string
  to?: string
}

export function Breadcrumbs() {
  const params = useParams()
  const location = useLocation()

  const crumbs: Crumb[] = [{ label: "Restaurants", to: "/" }]

  const isRestaurantDetail =
    location.pathname.match(/^\/restaurants\/\d+$/)
  const isImport = location.pathname === "/import"

  if (isRestaurantDetail) {
    crumbs.push({ label: `Restaurant #${params.id}` })
  }

  if (isImport) {
    crumbs.push({ label: "Import" })
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {crumbs.map((crumb, i) => (
          <BreadcrumbItem key={i}>
            {i > 0 && <BreadcrumbSeparator />}
            {crumb.to && i < crumbs.length - 1 ? (
              <BreadcrumbLink asChild>
                <Link to={crumb.to}>{crumb.label}</Link>
              </BreadcrumbLink>
            ) : (
              <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
            )}
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
