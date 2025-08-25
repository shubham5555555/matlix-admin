"use client"

import { Label } from "@/components/ui/label"

import { useState } from "react"
import { RoleTable } from "./role-table"
import { RoleForm } from "./role-form"
import type { Role } from "@/lib/api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, Lock } from "lucide-react"

export function RoleManagement() {
  const [view, setView] = useState<"list" | "create" | "edit" | "view">("list")
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)

  const handleCreateRole = () => {
    setSelectedRole(null)
    setView("create")
  }

  const handleEditRole = (role: Role) => {
    setSelectedRole(role)
    setView("edit")
  }

  const handleViewRole = (role: Role) => {
    setSelectedRole(role)
    setView("view")
  }

  const handleSaveRole = (role: Role) => {
    // Handle save logic here
    console.log("Saving role:", role)
    setView("list")
    setSelectedRole(null)
  }

  const handleCancel = () => {
    setView("list")
    setSelectedRole(null)
  }

  if (view === "create" || view === "edit") {
    return <RoleForm role={selectedRole} onSave={handleSaveRole} onCancel={handleCancel} />
  }

  if (view === "view" && selectedRole) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Role Details</h2>
            <p className="text-muted-foreground">View role information and permissions</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancel}>
              Back to List
            </Button>
            <Button onClick={() => handleEditRole(selectedRole)}>Edit Role</Button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Role Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{selectedRole.name}</CardTitle>
                    <CardDescription>Role Information</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Description</Label>
                  <p className="text-sm text-muted-foreground mt-1">{selectedRole.description}</p>
                </div>

                <div>
                  <Label className="text-sm font-medium">Role ID</Label>
                  <p className="text-sm text-muted-foreground mt-1">{selectedRole._id}</p>
                </div>

                <div>
                  <Label className="text-sm font-medium">Total Permissions</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedRole.permissions.reduce((count, permission) => {
                      return (
                        count +
                        (permission.create ? 1 : 0) +
                        (permission.read ? 1 : 0) +
                        (permission.update ? 1 : 0) +
                        (permission.delete ? 1 : 0)
                      )
                    }, 0)}{" "}
                    permissions across {selectedRole.permissions.length} resources
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Permissions Detail */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Permissions</CardTitle>
                <CardDescription>Detailed permission breakdown</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedRole.permissions.map((permission, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Lock className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium capitalize">{permission.resource}</span>
                      </div>
                      <div className="flex gap-1">
                        {permission.create && (
                          <Badge variant="default" className="text-xs">
                            Create
                          </Badge>
                        )}
                        {permission.read && (
                          <Badge variant="secondary" className="text-xs">
                            Read
                          </Badge>
                        )}
                        {permission.update && (
                          <Badge variant="outline" className="text-xs">
                            Update
                          </Badge>
                        )}
                        {permission.delete && (
                          <Badge variant="destructive" className="text-xs">
                            Delete
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-xs">
                      <div
                        className={`p-2 rounded text-center ${permission.create ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-500"}`}
                      >
                        Create: {permission.create ? "Yes" : "No"}
                      </div>
                      <div
                        className={`p-2 rounded text-center ${permission.read ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-500"}`}
                      >
                        Read: {permission.read ? "Yes" : "No"}
                      </div>
                      <div
                        className={`p-2 rounded text-center ${permission.update ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-500"}`}
                      >
                        Update: {permission.update ? "Yes" : "No"}
                      </div>
                      <div
                        className={`p-2 rounded text-center ${permission.delete ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-500"}`}
                      >
                        Delete: {permission.delete ? "Yes" : "No"}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Role Management</h2>
        <p className="text-muted-foreground">Configure user roles and permissions for your e-commerce platform</p>
      </div>

      <RoleTable onCreateRole={handleCreateRole} onEditRole={handleEditRole} onViewRole={handleViewRole} />
    </div>
  )
}
