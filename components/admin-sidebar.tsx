"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { LayoutDashboard, Package, Users, ShieldCheck, Settings, LogOut, Store, FileText, Folder } from "lucide-react"

interface SidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
  { name: "Products", icon: Package, id: "products" },
  { name: "Categories", icon: Folder, id: "categories" },
  { name: "Quotes", icon: FileText, id: "quotes" },
  { name: "Roles", icon: ShieldCheck, id: "roles" },
  { name: "Users", icon: Users, id: "users" },
  { name: "Settings", icon: Settings, id: "settings" },
]

export function AdminSidebar({ activeSection, onSectionChange }: SidebarProps) {
  const { user, logout } = useAuth()

  const handleSectionChange = (sectionId: string) => {
    console.log("[v0] Sidebar navigation clicked:", sectionId)
    onSectionChange(sectionId)
  }

  return (
    <div className="flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo/Brand */}
      <div className="flex h-16 items-center gap-2 px-6 border-b border-sidebar-border">
        <Store className="h-6 w-6 text-sidebar-accent" />
        <span className="text-lg font-semibold text-sidebar-foreground">Admin Panel</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => (
          <Button
            key={item.id}
            variant={activeSection === item.id ? "secondary" : "ghost"}
            className={cn(
              "w-full justify-start gap-3 h-10",
              activeSection === item.id
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            )}
            onClick={() => handleSectionChange(item.id)}
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </Button>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="border-t border-sidebar-border p-4">
        <div className="mb-3 text-sm text-sidebar-foreground">
          <div className="font-medium">{user?.name}</div>
          <div className="text-muted-foreground">{user?.email}</div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}
