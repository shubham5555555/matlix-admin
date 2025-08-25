"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, Users, ShieldCheck, TrendingUp, DollarSign, ShoppingCart } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  description: string
  icon: React.ComponentType<{ className?: string }>
  trend?: {
    value: string
    isPositive: boolean
  }
}

function StatCard({ title, value, description, icon: Icon, trend }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-xs text-muted-foreground">{description}</p>
          {trend && (
            <Badge variant={trend.isPositive ? "default" : "destructive"} className="text-xs">
              {trend.isPositive ? "+" : ""}
              {trend.value}
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export function DashboardStats() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      description: "from last month",
      icon: DollarSign,
      trend: { value: "20.1%", isPositive: true },
    },
    {
      title: "Total Orders",
      value: "2,350",
      description: "from last month",
      icon: ShoppingCart,
      trend: { value: "15.3%", isPositive: true },
    },
    {
      title: "Total Products",
      value: "1,234",
      description: "active products",
      icon: Package,
      trend: { value: "12.5%", isPositive: true },
    },
    {
      title: "Active Users",
      value: "856",
      description: "registered users",
      icon: Users,
      trend: { value: "8.2%", isPositive: true },
    },
    {
      title: "User Roles",
      value: "12",
      description: "configured roles",
      icon: ShieldCheck,
      trend: { value: "2", isPositive: true },
    },
    {
      title: "Conversion Rate",
      value: "3.24%",
      description: "from last month",
      icon: TrendingUp,
      trend: { value: "0.5%", isPositive: true },
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  )
}
