"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Upload, Download, Settings } from "lucide-react"

interface QuickActionsProps {
  onSectionChange: (section: string) => void
}

export function QuickActions({ onSectionChange }: QuickActionsProps) {
  const actions = [
    {
      title: "Add Product",
      description: "Create a new product listing",
      icon: Plus,
      action: () => onSectionChange("products"),
      variant: "default" as const,
    },
    {
      title: "Manage Roles",
      description: "Configure user permissions",
      icon: Settings,
      action: () => onSectionChange("roles"),
      variant: "secondary" as const,
    },
    {
      title: "Export Data",
      description: "Download reports and analytics",
      icon: Download,
      action: () => console.log("Export data"),
      variant: "outline" as const,
    },
    {
      title: "Import Products",
      description: "Bulk upload product catalog",
      icon: Upload,
      action: () => console.log("Import products"),
      variant: "outline" as const,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Frequently used admin functions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 md:grid-cols-2">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant}
              className="h-auto p-4 flex flex-col items-start gap-2"
              onClick={action.action}
            >
              <div className="flex items-center gap-2 w-full">
                <action.icon className="h-4 w-4" />
                <span className="font-medium">{action.title}</span>
              </div>
              <span className="text-xs text-left opacity-70">{action.description}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
