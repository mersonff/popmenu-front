import type {
  Restaurant,
  Menu,
  MenuItem,
  ImportJob,
  ApiResponse,
  ApiError,
  RestaurantFormData,
  MenuFormData,
  MenuItemFormData,
} from "@/types/api"

const BASE = "/api"

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  })

  if (res.status === 204) return undefined as T

  const json = await res.json()

  if (!res.ok) {
    const err = json as ApiError
    const details = err.error.details?.join(", ")
    throw new Error(details || err.error.message)
  }

  return (json as ApiResponse<T>).data
}

// Restaurants
export const fetchRestaurants = () => request<Restaurant[]>("/restaurants")

export const fetchRestaurant = (id: number) =>
  request<Restaurant>(`/restaurants/${id}`)

export const createRestaurant = (data: RestaurantFormData) =>
  request<Restaurant>("/restaurants", {
    method: "POST",
    body: JSON.stringify({ restaurant: data }),
  })

export const updateRestaurant = (id: number, data: RestaurantFormData) =>
  request<Restaurant>(`/restaurants/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ restaurant: data }),
  })

export const deleteRestaurant = (id: number) =>
  request<void>(`/restaurants/${id}`, { method: "DELETE" })

// Menus
export const fetchMenus = (restaurantId: number) =>
  request<Menu[]>(`/restaurants/${restaurantId}/menus`)

export const createMenu = (restaurantId: number, data: MenuFormData) =>
  request<Menu>(`/restaurants/${restaurantId}/menus`, {
    method: "POST",
    body: JSON.stringify({ menu: data }),
  })

export const updateMenu = (
  restaurantId: number,
  id: number,
  data: MenuFormData,
) =>
  request<Menu>(`/restaurants/${restaurantId}/menus/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ menu: data }),
  })

export const deleteMenu = (restaurantId: number, id: number) =>
  request<void>(`/restaurants/${restaurantId}/menus/${id}`, {
    method: "DELETE",
  })

// Menu Items
export const fetchMenuItems = (restaurantId: number, menuId: number) =>
  request<MenuItem[]>(
    `/restaurants/${restaurantId}/menus/${menuId}/menu_items`,
  )

export const createMenuItem = (
  restaurantId: number,
  menuId: number,
  data: MenuItemFormData,
) =>
  request<MenuItem>(
    `/restaurants/${restaurantId}/menus/${menuId}/menu_items`,
    {
      method: "POST",
      body: JSON.stringify({ menu_item: data }),
    },
  )

export const updateMenuItem = (
  restaurantId: number,
  menuId: number,
  id: number,
  data: MenuItemFormData,
) =>
  request<MenuItem>(
    `/restaurants/${restaurantId}/menus/${menuId}/menu_items/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify({ menu_item: data }),
    },
  )

export const deleteMenuItem = (
  restaurantId: number,
  menuId: number,
  id: number,
) =>
  request<void>(
    `/restaurants/${restaurantId}/menus/${menuId}/menu_items/${id}`,
    { method: "DELETE" },
  )

// Import
export const createImport = (payload: string) =>
  request<ImportJob>("/imports", { method: "POST", body: payload })

export const fetchImportStatus = (id: number) =>
  request<ImportJob>(`/imports/${id}`)
