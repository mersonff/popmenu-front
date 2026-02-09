export interface Restaurant {
  id: number
  name: string
  address: string | null
  phone: string | null
  created_at: string
  updated_at: string
}

export interface Menu {
  id: number
  name: string
  description: string | null
  active: boolean
  restaurant_id: number
  created_at: string
  updated_at: string
}

export interface MenuItem {
  id: number
  name: string
  description: string
  price: string
  created_at: string
  updated_at: string
}

export interface ImportItemResult {
  name: string
  status: "created" | "existing" | "failed"
  error?: string
}

export interface ImportResult {
  restaurants_created?: number
  total: number
  created: number
  existing: number
  failed: number
  items: ImportItemResult[]
}

export type ImportStatus = "pending" | "processing" | "completed" | "failed"

export interface ImportJob {
  id: number
  status: ImportStatus
  created_at: string
  result?: ImportResult
  error_message?: string
}

export interface ApiResponse<T> {
  data: T
}

export interface ApiError {
  error: {
    message: string
    details?: string[]
  }
}

export interface RestaurantFormData {
  name: string
  address: string
  phone: string
}

export interface MenuFormData {
  name: string
  description: string
  active: boolean
}

export interface MenuItemFormData {
  name: string
  description: string
  price: string
}
