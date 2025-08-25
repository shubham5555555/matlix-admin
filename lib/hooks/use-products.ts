"use client"

import { useCallback, useEffect } from "react"
import { ApiService, type Product } from "@/lib/api"
import { useApp } from "@/contexts/app-context"
import { useMutation } from "./use-api"

export function useProducts() {
  const {
    state: { products },
    setProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    setProductsLoading,
    setProductsError,
    setProductsSearch,
    setProductsCategory,
    setProductsPage,
  } = useApp()

  const fetchProducts = useCallback(async () => {
    try {
      setProductsLoading(true)
      setProductsError(null)

      const response = await ApiService.getProducts({
        page: products.currentPage,
        limit: 10,
        ...(products.selectedCategory && { category: products.selectedCategory }),
      })

      setProducts(response.data)
    } catch (error) {
      setProductsError(error instanceof Error ? error.message : "Failed to fetch products")
    } finally {
      setProductsLoading(false)
    }
  }, [setProducts, setProductsLoading, setProductsError, products.currentPage, products.selectedCategory])

  const createProductMutation = useMutation(
    async (productData: Omit<Product, "_id">) => {
      return await ApiService.createProduct(productData)
    },
    {
      onSuccess: (product) => {
        addProduct(product)
      },
      successMessage: "Product created successfully",
      errorMessage: "Failed to create product",
    },
  )

  // Update product mutation
  const updateProductMutation = useMutation(
    async ({ id, data }: { id: string; data: Partial<Product> }) => {
      // Simulate API call - replace with real API when available
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const updatedProduct: Product = {
        ...products.items.find((p) => p._id === id)!,
        ...data,
      }
      return updatedProduct
    },
    {
      onSuccess: (product) => {
        updateProduct(product)
      },
      successMessage: "Product updated successfully",
      errorMessage: "Failed to update product",
    },
  )

  // Delete product mutation
  const deleteProductMutation = useMutation(
    async (productId: string) => {
      // Simulate API call - replace with real API when available
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return productId
    },
    {
      onSuccess: (productId) => {
        deleteProduct(productId)
      },
      successMessage: "Product deleted successfully",
      errorMessage: "Failed to delete product",
    },
  )

  // Load products on mount
  useEffect(() => {
    if (products.items.length === 0 && !products.loading) {
      fetchProducts()
    }
  }, [fetchProducts, products.items.length, products.loading])

  // Filtered products based on search and category
  const filteredProducts = products.items.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(products.searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(products.searchTerm.toLowerCase())

    const matchesCategory = !products.selectedCategory || product.category === products.selectedCategory

    return matchesSearch && matchesCategory
  })

  return {
    products: filteredProducts,
    loading: products.loading,
    error: products.error,
    searchTerm: products.searchTerm,
    selectedCategory: products.selectedCategory,
    currentPage: products.currentPage,
    totalPages: products.totalPages,
    // Actions
    refetch: fetchProducts,
    setSearch: setProductsSearch,
    setCategory: setProductsCategory,
    setPage: setProductsPage,
    // Mutations
    createProduct: createProductMutation.mutate,
    updateProduct: (id: string, data: Partial<Product>) => updateProductMutation.mutate({ id, data }),
    deleteProduct: deleteProductMutation.mutate,
    // Mutation states
    creating: createProductMutation.loading,
    updating: updateProductMutation.loading,
    deleting: deleteProductMutation.loading,
  }
}
