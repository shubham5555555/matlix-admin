"use client"

import { useAuth } from "@/contexts/auth-context"
import { useApp } from "@/contexts/app-context"
import { LoginForm } from "@/components/login-form"
import { AdminSidebar } from "@/components/admin-sidebar"
import { AdminHeader } from "@/components/admin-header"
import { DashboardStats } from "@/components/dashboard-stats"
import { RecentActivity } from "@/components/recent-activity"
import { QuickActions } from "@/components/quick-actions"
import { ProductManagement } from "@/components/products/product-management"
import { RoleManagement } from "@/components/roles/role-management"
import { QuoteManagement } from "@/components/quotes/quote-management"
import { CategoryManagement } from "@/components/categories/category-management"

function DashboardContent({ onSectionChange }: { onSectionChange: (section: string) => void }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Dashboard Overview</h2>
        <p className="text-muted-foreground">Monitor your e-commerce platform performance and activity</p>
      </div>

      {/* Stats Grid */}
      <DashboardStats />

      {/* Activity and Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <div>
          <QuickActions onSectionChange={onSectionChange} />
        </div>
      </div>
    </div>
  )
}

function AdminDashboard() {
  const {
    state: { ui },
    setSidebarOpen,
    setActiveSection,
  } = useApp()

  const getSectionTitle = (section: string) => {
    switch (section) {
      case "dashboard":
        return "Dashboard"
      case "products":
        return "Product Management"
      case "roles":
        return "Role Management"
      case "quotes":
        return "Quote Management"
      case "categories":
        return "Category Management"
      case "users":
        return "User Management"
      case "settings":
        return "Settings"
      default:
        return "Dashboard"
    }
  }

  const renderContent = () => {
    console.log("[v0] Rendering section:", ui.activeSection)

    switch (ui.activeSection) {
      case "dashboard":
        return <DashboardContent onSectionChange={setActiveSection} />
      case "products":
        return <ProductManagement />
      case "roles":
        return <RoleManagement />
      case "quotes":
        return <QuoteManagement />
      case "categories":
        console.log("[v0] Rendering CategoryManagement component")
        return <CategoryManagement />
      case "users":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">User Management</h2>
              <p className="text-muted-foreground">Manage user accounts and access</p>
            </div>
            <div className="bg-muted/30 rounded-lg p-8 text-center">
              <p className="text-muted-foreground">User management interface coming soon...</p>
            </div>
          </div>
        )
      case "settings":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Settings</h2>
              <p className="text-muted-foreground">Configure system settings and preferences</p>
            </div>
            <div className="bg-muted/30 rounded-lg p-8 text-center">
              <p className="text-muted-foreground">Settings interface coming soon...</p>
            </div>
          </div>
        )
      default:
        return <DashboardContent onSectionChange={setActiveSection} />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - hidden on mobile, overlay on tablet */}
      <div
        className={`${ui.sidebarOpen ? "block" : "hidden"} md:block fixed md:relative inset-y-0 left-0 z-50 md:z-auto`}
      >
        <AdminSidebar activeSection={ui.activeSection} onSectionChange={setActiveSection} />
      </div>

      {/* Mobile sidebar overlay */}
      {ui.sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader title={getSectionTitle(ui.activeSection)} onMenuToggle={() => setSidebarOpen(!ui.sidebarOpen)} />
        <main className="flex-1 overflow-auto">
          <div className="p-6">{renderContent()}</div>
        </main>
      </div>
    </div>
  )
}

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return <AdminDashboard />
}
