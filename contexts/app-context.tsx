"use client"

import type React from "react"
import { createContext, useContext, useReducer, useCallback } from "react"
import type { Product, Role } from "@/lib/api"

interface AppState {
  products: {
    items: Product[]
    loading: boolean
    error: string | null
    currentPage: number
    totalPages: number
    searchTerm: string
    selectedCategory: string
  }
  roles: {
    items: Role[]
    loading: boolean
    error: string | null
    searchTerm: string
  }
  ui: {
    sidebarOpen: boolean
    activeSection: string
    theme: "light" | "dark"
  }
}

type AppAction =
  | { type: "SET_PRODUCTS"; payload: Product[] }
  | { type: "SET_PRODUCTS_LOADING"; payload: boolean }
  | { type: "SET_PRODUCTS_ERROR"; payload: string | null }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: string }
  | { type: "SET_PRODUCTS_SEARCH"; payload: string }
  | { type: "SET_PRODUCTS_CATEGORY"; payload: string }
  | { type: "SET_PRODUCTS_PAGE"; payload: number }
  | { type: "SET_ROLES"; payload: Role[] }
  | { type: "SET_ROLES_LOADING"; payload: boolean }
  | { type: "SET_ROLES_ERROR"; payload: string | null }
  | { type: "ADD_ROLE"; payload: Role }
  | { type: "UPDATE_ROLE"; payload: Role }
  | { type: "DELETE_ROLE"; payload: string }
  | { type: "SET_ROLES_SEARCH"; payload: string }
  | { type: "SET_SIDEBAR_OPEN"; payload: boolean }
  | { type: "SET_ACTIVE_SECTION"; payload: string }
  | { type: "SET_THEME"; payload: "light" | "dark" }

const initialState: AppState = {
  products: {
    items: [],
    loading: false,
    error: null,
    currentPage: 1,
    totalPages: 1,
    searchTerm: "",
    selectedCategory: "",
  },
  roles: {
    items: [],
    loading: false,
    error: null,
    searchTerm: "",
  },
  ui: {
    sidebarOpen: false,
    activeSection: "dashboard",
    theme: "light",
  },
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    // Product actions
    case "SET_PRODUCTS":
      return {
        ...state,
        products: { ...state.products, items: action.payload, loading: false, error: null },
      }
    case "SET_PRODUCTS_LOADING":
      return {
        ...state,
        products: { ...state.products, loading: action.payload },
      }
    case "SET_PRODUCTS_ERROR":
      return {
        ...state,
        products: { ...state.products, error: action.payload, loading: false },
      }
    case "ADD_PRODUCT":
      return {
        ...state,
        products: { ...state.products, items: [...state.products.items, action.payload] },
      }
    case "UPDATE_PRODUCT":
      return {
        ...state,
        products: {
          ...state.products,
          items: state.products.items.map((product) => (product._id === action.payload._id ? action.payload : product)),
        },
      }
    case "DELETE_PRODUCT":
      return {
        ...state,
        products: {
          ...state.products,
          items: state.products.items.filter((product) => product._id !== action.payload),
        },
      }
    case "SET_PRODUCTS_SEARCH":
      return {
        ...state,
        products: { ...state.products, searchTerm: action.payload },
      }
    case "SET_PRODUCTS_CATEGORY":
      return {
        ...state,
        products: { ...state.products, selectedCategory: action.payload },
      }
    case "SET_PRODUCTS_PAGE":
      return {
        ...state,
        products: { ...state.products, currentPage: action.payload },
      }

    // Role actions
    case "SET_ROLES":
      return {
        ...state,
        roles: { ...state.roles, items: action.payload, loading: false, error: null },
      }
    case "SET_ROLES_LOADING":
      return {
        ...state,
        roles: { ...state.roles, loading: action.payload },
      }
    case "SET_ROLES_ERROR":
      return {
        ...state,
        roles: { ...state.roles, error: action.payload, loading: false },
      }
    case "ADD_ROLE":
      return {
        ...state,
        roles: { ...state.roles, items: [...state.roles.items, action.payload] },
      }
    case "UPDATE_ROLE":
      return {
        ...state,
        roles: {
          ...state.roles,
          items: state.roles.items.map((role) => (role._id === action.payload._id ? action.payload : role)),
        },
      }
    case "DELETE_ROLE":
      return {
        ...state,
        roles: {
          ...state.roles,
          items: state.roles.items.filter((role) => role._id !== action.payload),
        },
      }
    case "SET_ROLES_SEARCH":
      return {
        ...state,
        roles: { ...state.roles, searchTerm: action.payload },
      }

    // UI actions
    case "SET_SIDEBAR_OPEN":
      return {
        ...state,
        ui: { ...state.ui, sidebarOpen: action.payload },
      }
    case "SET_ACTIVE_SECTION":
      return {
        ...state,
        ui: { ...state.ui, activeSection: action.payload },
      }
    case "SET_THEME":
      return {
        ...state,
        ui: { ...state.ui, theme: action.payload },
      }

    default:
      return state
  }
}

interface AppContextType {
  state: AppState
  dispatch: React.Dispatch<AppAction>
  // Product actions
  setProducts: (products: Product[]) => void
  addProduct: (product: Product) => void
  updateProduct: (product: Product) => void
  deleteProduct: (productId: string) => void
  setProductsLoading: (loading: boolean) => void
  setProductsError: (error: string | null) => void
  setProductsSearch: (search: string) => void
  setProductsCategory: (category: string) => void
  setProductsPage: (page: number) => void
  // Role actions
  setRoles: (roles: Role[]) => void
  addRole: (role: Role) => void
  updateRole: (role: Role) => void
  deleteRole: (roleId: string) => void
  setRolesLoading: (loading: boolean) => void
  setRolesError: (error: string | null) => void
  setRolesSearch: (search: string) => void
  // UI actions
  setSidebarOpen: (open: boolean) => void
  setActiveSection: (section: string) => void
  setTheme: (theme: "light" | "dark") => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Product actions
  const setProducts = useCallback((products: Product[]) => {
    dispatch({ type: "SET_PRODUCTS", payload: products })
  }, [])

  const addProduct = useCallback((product: Product) => {
    dispatch({ type: "ADD_PRODUCT", payload: product })
  }, [])

  const updateProduct = useCallback((product: Product) => {
    dispatch({ type: "UPDATE_PRODUCT", payload: product })
  }, [])

  const deleteProduct = useCallback((productId: string) => {
    dispatch({ type: "DELETE_PRODUCT", payload: productId })
  }, [])

  const setProductsLoading = useCallback((loading: boolean) => {
    dispatch({ type: "SET_PRODUCTS_LOADING", payload: loading })
  }, [])

  const setProductsError = useCallback((error: string | null) => {
    dispatch({ type: "SET_PRODUCTS_ERROR", payload: error })
  }, [])

  const setProductsSearch = useCallback((search: string) => {
    dispatch({ type: "SET_PRODUCTS_SEARCH", payload: search })
  }, [])

  const setProductsCategory = useCallback((category: string) => {
    dispatch({ type: "SET_PRODUCTS_CATEGORY", payload: category })
  }, [])

  const setProductsPage = useCallback((page: number) => {
    dispatch({ type: "SET_PRODUCTS_PAGE", payload: page })
  }, [])

  // Role actions
  const setRoles = useCallback((roles: Role[]) => {
    dispatch({ type: "SET_ROLES", payload: roles })
  }, [])

  const addRole = useCallback((role: Role) => {
    dispatch({ type: "ADD_ROLE", payload: role })
  }, [])

  const updateRole = useCallback((role: Role) => {
    dispatch({ type: "UPDATE_ROLE", payload: role })
  }, [])

  const deleteRole = useCallback((roleId: string) => {
    dispatch({ type: "DELETE_ROLE", payload: roleId })
  }, [])

  const setRolesLoading = useCallback((loading: boolean) => {
    dispatch({ type: "SET_ROLES_LOADING", payload: loading })
  }, [])

  const setRolesError = useCallback((error: string | null) => {
    dispatch({ type: "SET_ROLES_ERROR", payload: error })
  }, [])

  const setRolesSearch = useCallback((search: string) => {
    dispatch({ type: "SET_ROLES_SEARCH", payload: search })
  }, [])

  // UI actions
  const setSidebarOpen = useCallback((open: boolean) => {
    dispatch({ type: "SET_SIDEBAR_OPEN", payload: open })
  }, [])

  const setActiveSection = useCallback((section: string) => {
    dispatch({ type: "SET_ACTIVE_SECTION", payload: section })
  }, [])

  const setTheme = useCallback((theme: "light" | "dark") => {
    dispatch({ type: "SET_THEME", payload: theme })
  }, [])

  const value = {
    state,
    dispatch,
    // Product actions
    setProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    setProductsLoading,
    setProductsError,
    setProductsSearch,
    setProductsCategory,
    setProductsPage,
    // Role actions
    setRoles,
    addRole,
    updateRole,
    deleteRole,
    setRolesLoading,
    setRolesError,
    setRolesSearch,
    // UI actions
    setSidebarOpen,
    setActiveSection,
    setTheme,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
