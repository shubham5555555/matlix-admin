"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { formatDistanceToNow } from "date-fns"

interface Activity {
  id: string
  type: "product" | "user" | "role" | "order"
  title: string
  description: string
  timestamp: Date
  user?: {
    name: string
    email: string
  }
}

const activities: Activity[] = [
  {
    id: "1",
    type: "product",
    title: "New product added",
    description: "Wireless Bluetooth Headphones added to Electronics category",
    timestamp: new Date(Date.now() - 2 * 60 * 1000),
    user: { name: "John Doe", email: "john@example.com" },
  },
  {
    id: "2",
    type: "role",
    title: "User role updated",
    description: "Manager role permissions modified",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    user: { name: "Admin", email: "admin@example.com" },
  },
  {
    id: "3",
    type: "user",
    title: "New user registered",
    description: "Sarah Wilson joined as a customer",
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
  },
  {
    id: "4",
    type: "order",
    title: "Order completed",
    description: "Order #ORD-2024-001 has been fulfilled",
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    user: { name: "Mike Johnson", email: "mike@example.com" },
  },
  {
    id: "5",
    type: "product",
    title: "Product updated",
    description: "Smart Watch inventory updated",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    user: { name: "Jane Smith", email: "jane@example.com" },
  },
]

function getActivityColor(type: Activity["type"]) {
  switch (type) {
    case "product":
      return "bg-chart-1"
    case "user":
      return "bg-chart-4"
    case "role":
      return "bg-chart-2"
    case "order":
      return "bg-chart-5"
    default:
      return "bg-muted"
  }
}

function getActivityBadge(type: Activity["type"]) {
  switch (type) {
    case "product":
      return <Badge variant="secondary">Product</Badge>
    case "user":
      return <Badge variant="outline">User</Badge>
    case "role":
      return <Badge variant="default">Role</Badge>
    case "order":
      return <Badge className="bg-chart-5 text-white">Order</Badge>
    default:
      return <Badge variant="secondary">Activity</Badge>
  }
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest updates from your e-commerce platform</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className={`h-2 w-2 rounded-full mt-2 ${getActivityColor(activity.type)}`} />
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{activity.title}</p>
                  {getActivityBadge(activity.type)}
                </div>
                <p className="text-xs text-muted-foreground">{activity.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  {activity.user && (
                    <>
                      <Avatar className="h-5 w-5">
                        <AvatarFallback className="text-xs">{activity.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-muted-foreground">{activity.user.name}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                    </>
                  )}
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
