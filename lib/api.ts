const BASE_URL = "http://localhost:3005"

export interface Product {
  _id?: string
  name: string
  slug: string
  description: string
  price: number
  originalPrice: number
  category: string
  subcategory: string
  images: string[]
  features: string[]
  dimensions: {
    width: number
    height: number
    depth: number
    unit: string
  }
  materials: string[]
  colors: string[]
  inStock: boolean
  isNew: boolean
  isFeatured: boolean
  rating: number
  reviewCount: number
}

export interface Role {
  _id?: string
  name: string
  description: string
  permissions: Permission[]
}

export interface Permission {
  resource: string
  create: boolean
  read: boolean
  update: boolean
  delete: boolean
}

export interface Quote {
  _id?: string
  customerInfo: {
    name: string
    email: string
    phone: string
    company: string
    address: {
      street: string
      city: string
      state: string
      zipCode: string
      country: string
    }
  }
  items: Array<{
    productId: string
    productName: string
    quantity: number
    selectedColor?: string
    customizations?: string
  }>
  projectDetails: {
    projectType: string
    timeline: string
    budget: string
    description: string
    specialRequirements: string
  }
  preferredContactMethod: string
  preferredContactTime: string
  status: string
  createdAt: string
  updatedAt: string
}

export interface Category {
  _id?: string
  name: string
  slug: string
  description: string
  image: string
  subcategories: string[]
}

export interface ApiResponse<T> {
  status: number
  message: string
  source: string
  data?: T
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  last_page: number
}

export class ApiService {
  private static getAuthHeaders() {
    const token = localStorage.getItem("accessToken")
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    }
  }

  // Product API methods
  static async getProducts(params?: { category?: string; limit?: number; page?: number }): Promise<
    PaginatedResponse<Product>
  > {
    const searchParams = new URLSearchParams()
    if (params?.category) searchParams.append("category", params.category)
    if (params?.limit) searchParams.append("limit", params.limit.toString())
    if (params?.page) searchParams.append("page", params.page.toString())

    const response = await fetch(`${BASE_URL}/v1/api/products?${searchParams}`, {
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to fetch products")
    const result: ApiResponse<PaginatedResponse<Product>> = await response.json()
    return result.data || { data: [], total: 0, page: 1, last_page: 1 }
  }

  static async getProduct(id: string): Promise<Product> {
    const response = await fetch(`${BASE_URL}/v1/api/products/product/${id}`, {
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to fetch product")
    const result: ApiResponse<Product> = await response.json()
    return result.data!
  }

  static async createProduct(product: Omit<Product, "_id">): Promise<Product> {
    const response = await fetch(`${BASE_URL}/v1/api/products`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(product),
    })

    if (!response.ok) throw new Error("Failed to create product")
    const result: ApiResponse<Product> = await response.json()
    return result.data!
  }

  static async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    const response = await fetch(`${BASE_URL}/v1/api/products/${id}`, {
      method: "PATCH",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(product),
    })

    if (!response.ok) throw new Error("Failed to update product")
    const result: ApiResponse<Product> = await response.json()
    return result.data!
  }

  static async deleteProduct(id: string): Promise<void> {
    const response = await fetch(`${BASE_URL}/v1/api/products/product/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to delete product")
  }

  // Role API methods
  static async getRoles() {
    const response = await fetch(`${BASE_URL}/v1/api/roles`, {
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to fetch roles")
    return response.json()
  }

  static async getRole(id: string) {
    const response = await fetch(`${BASE_URL}/v1/api/roles/role/${id}`, {
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to fetch role")
    return response.json()
  }

  static async createRole(role: Role) {
    const response = await fetch(`${BASE_URL}/v1/api/roles`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(role),
    })

    if (!response.ok) throw new Error("Failed to create role")
    return response.json()
  }

  static async updateRole(id: string, role: Partial<Role>) {
    const response = await fetch(`${BASE_URL}/v1/api/roles/role/${id}`, {
      method: "PATCH",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(role),
    })

    if (!response.ok) throw new Error("Failed to update role")
    return response.json()
  }

  static async deleteRole(id: string) {
    const response = await fetch(`${BASE_URL}/v1/api/roles/role/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to delete role")
    return response.json()
  }

  // Quote API methods
  static async getQuotes(): Promise<Quote[]> {
    const response = await fetch(`${BASE_URL}/v1/api/quotes`, {
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to fetch quotes")
    const result = await response.json()

    // Handle the array format from the API response
    if (Array.isArray(result)) {
      return result
    } else if (result.data && Array.isArray(result.data)) {
      return result.data
    } else {
      // Handle the object format with numbered keys
      return Object.values(result).filter(
        (item) => typeof item === "object" && item !== null && "_id" in item,
      ) as Quote[]
    }
  }

  // Category API methods
  static async getCategories(params?: { page?: number; limit?: number }): Promise<PaginatedResponse<Category>> {
    const searchParams = new URLSearchParams()
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.limit) searchParams.append("limit", params.limit.toString())

    const response = await fetch(`${BASE_URL}/v1/api/categories?${searchParams}`, {
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to fetch categories")
    const result: ApiResponse<PaginatedResponse<Category>> = await response.json()
    return result.data || { data: [], total: 0, page: 1, last_page: 1 }
  }

  static async getCategoriesList(): Promise<Category[]> {
    const response = await fetch(`${BASE_URL}/v1/api/categories/list`, {
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to fetch categories list")
    const result: ApiResponse<Category[]> = await response.json()
    return result.data || []
  }

  static async createCategory(category: Omit<Category, "_id">): Promise<Category> {
    const response = await fetch(`${BASE_URL}/v1/api/categories`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(category),
    })

    if (!response.ok) throw new Error("Failed to create category")
    const result: ApiResponse<Category> = await response.json()
    return result.data!
  }

  static async updateCategory(id: string, category: Partial<Category>): Promise<Category> {
    const response = await fetch(`${BASE_URL}/v1/api/categories/category/${id}`, {
      method: "PATCH",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(category),
    })

    if (!response.ok) throw new Error("Failed to update category")
    const result: ApiResponse<Category> = await response.json()
    return result.data!
  }

  static async deleteCategory(id: string): Promise<void> {
    const response = await fetch(`${BASE_URL}/v1/api/categories/category/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to delete category")
  }
}