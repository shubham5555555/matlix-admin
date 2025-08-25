"use client"

import { useState } from "react"
import { ProductTable } from "./product-table"
import { ProductForm } from "./product-form"
import type { Product } from "@/lib/api"

export function ProductManagement() {
  const [view, setView] = useState<"list" | "create" | "edit" | "view">("list")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const handleCreateProduct = () => {
    setSelectedProduct(null)
    setView("create")
  }

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product)
    setView("edit")
  }

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product)
    setView("view")
  }

  const handleSaveProduct = (product: Product) => {
    // Handle save logic here
    console.log("Saving product:", product)
    setView("list")
    setSelectedProduct(null)
  }

  const handleCancel = () => {
    setView("list")
    setSelectedProduct(null)
  }

  if (view === "create" || view === "edit") {
    return <ProductForm product={selectedProduct} onSave={handleSaveProduct} onCancel={handleCancel} />
  }

  if (view === "view" && selectedProduct) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Product Details</h2>
            <p className="text-muted-foreground">View product information</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handleCancel} className="px-4 py-2 text-sm border rounded-md hover:bg-muted">
              Back to List
            </button>
            <button
              onClick={() => handleEditProduct(selectedProduct)}
              className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              Edit Product
            </button>
          </div>
        </div>

        <div className="bg-muted/30 rounded-lg p-8 text-center">
          <p className="text-muted-foreground">Product detail view coming soon...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Product Management</h2>
        <p className="text-muted-foreground">Manage your product catalog and inventory</p>
      </div>

      <ProductTable
        onCreateProduct={handleCreateProduct}
        onEditProduct={handleEditProduct}
        onViewProduct={handleViewProduct}
      />
    </div>
  )
}