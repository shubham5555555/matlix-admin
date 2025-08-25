"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Role, Permission } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { Shield, Check, X } from "lucide-react"

interface RoleFormProps {
  role?: Role | null
  onSave: (role: Role) => void
  onCancel: () => void
}

const defaultResources = [
  { name: "products", label: "Products", description: "Manage product catalog and inventory" },
  { name: "users", label: "Users", description: "Manage user accounts and profiles" },
  { name: "roles", label: "Roles", description: "Manage user roles and permissions" },
  { name: "orders", label: "Orders", description: "Manage customer orders and transactions" },
  { name: "analytics", label: "Analytics", description: "View reports and analytics data" },
  { name: "settings", label: "Settings", description: "Configure system settings" },
]

const permissionTypes = [
  { key: "create" as const, label: "Create", description: "Add new items" },
  { key: "read" as const, label: "Read", description: "View existing items" },
  { key: "update" as const, label: "Update", description: "Modify existing items" },
  { key: "delete" as const, label: "Delete", description: "Remove items" },
]

export function RoleForm({ role, onSave, onCancel }: RoleFormProps) {
  const [formData, setFormData] = useState<Partial<Role>>({
    name: "",
    description: "",
    permissions: [],
  })
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    if (role) {
      setFormData(role)
    } else {
      // Initialize with default permissions structure
      const defaultPermissions: Permission[] = defaultResources.map((resource) => ({
        resource: resource.name,
        create: false,
        read: false,
        update: false,
        delete: false,
      }))
      setFormData({
        name: "",
        description: "",
        permissions: defaultPermissions,
      })
    }
  }, [role])

  const handleInputChange = (field: keyof Role, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handlePermissionChange = (resourceName: string, permissionType: keyof Permission, value: boolean) => {
    setFormData((prev) => ({
      ...prev,
      permissions:
        prev.permissions?.map((permission) =>
          permission.resource === resourceName ? { ...permission, [permissionType]: value } : permission,
        ) || [],
    }))
  }

  const toggleAllPermissions = (resourceName: string, enable: boolean) => {
    setFormData((prev) => ({
      ...prev,
      permissions:
        prev.permissions?.map((permission) =>
          permission.resource === resourceName
            ? {
                ...permission,
                create: enable,
                read: enable,
                update: enable,
                delete: enable,
              }
            : permission,
        ) || [],
    }))
  }

  const getResourcePermission = (resourceName: string): Permission | undefined => {
    return formData.permissions?.find((p) => p.resource === resourceName)
  }

  const isResourceFullyEnabled = (resourceName: string): boolean => {
    const permission = getResourcePermission(resourceName)
    return !!(permission?.create && permission?.read && permission?.update && permission?.delete)
  }

  const isResourcePartiallyEnabled = (resourceName: string): boolean => {
    const permission = getResourcePermission(resourceName)
    return !!(permission && (permission.create || permission.read || permission.update || permission.delete))
  }

  const getPermissionCount = (): number => {
    return (
      formData.permissions?.reduce((count, permission) => {
        return (
          count +
          (permission.create ? 1 : 0) +
          (permission.read ? 1 : 0) +
          (permission.update ? 1 : 0) +
          (permission.delete ? 1 : 0)
        )
      }, 0) || 0
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (role?._id) {
        // Update existing role
        // await ApiService.updateRole(role._id, formData)
        toast({
          title: "Success",
          description: "Role updated successfully",
        })
      } else {
        // Create new role
        // await ApiService.createRole(formData as Role)
        toast({
          title: "Success",
          description: "Role created successfully",
        })
      }

      onSave(formData as Role)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save role",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{role ? "Edit Role" : "Create Role"}</h2>
          <p className="text-muted-foreground">
            {role ? "Update role information and permissions" : "Define a new role with specific permissions"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Saving..." : "Save Role"}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Basic Information */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Role name and description</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Role Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Enter role name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Describe this role..."
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Permission Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Permission Summary</CardTitle>
                <CardDescription>Overview of assigned permissions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{getPermissionCount()}</div>
                  <div className="text-sm text-muted-foreground">Total Permissions</div>
                </div>

                <Separator />

                <div className="space-y-2">
                  {defaultResources.map((resource) => {
                    const isEnabled = isResourcePartiallyEnabled(resource.name)
                    const isFullyEnabled = isResourceFullyEnabled(resource.name)

                    return (
                      <div key={resource.name} className="flex items-center justify-between">
                        <span className="text-sm">{resource.label}</span>
                        <div className="flex items-center gap-1">
                          {isFullyEnabled ? (
                            <Badge variant="default" className="text-xs">
                              Full Access
                            </Badge>
                          ) : isEnabled ? (
                            <Badge variant="secondary" className="text-xs">
                              Partial
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-xs">
                              No Access
                            </Badge>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Permissions */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Permissions</CardTitle>
                <CardDescription>Configure access permissions for each resource</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {defaultResources.map((resource) => {
                  const permission = getResourcePermission(resource.name)
                  const isFullyEnabled = isResourceFullyEnabled(resource.name)

                  return (
                    <div key={resource.name} className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-md">
                            <Shield className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium">{resource.label}</div>
                            <div className="text-sm text-muted-foreground">{resource.description}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => toggleAllPermissions(resource.name, !isFullyEnabled)}
                          >
                            {isFullyEnabled ? (
                              <>
                                <X className="mr-1 h-3 w-3" />
                                Disable All
                              </>
                            ) : (
                              <>
                                <Check className="mr-1 h-3 w-3" />
                                Enable All
                              </>
                            )}
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 ml-11">
                        {permissionTypes.map((permType) => (
                          <div key={permType.key} className="flex items-center space-x-2">
                            <Switch
                              id={`${resource.name}-${permType.key}`}
                              checked={permission?.[permType.key] || false}
                              onCheckedChange={(checked) =>
                                handlePermissionChange(resource.name, permType.key, checked)
                              }
                            />
                            <div>
                              <Label
                                htmlFor={`${resource.name}-${permType.key}`}
                                className="text-sm font-medium cursor-pointer"
                              >
                                {permType.label}
                              </Label>
                              <div className="text-xs text-muted-foreground">{permType.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <Separator />
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}
