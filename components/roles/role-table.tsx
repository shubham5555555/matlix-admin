"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Role } from "@/lib/api"
import { MoreHorizontal, Edit, Eye, Trash2, Search, Plus, Shield } from "lucide-react"
import { useRoles } from "@/lib/hooks/use-roles"

interface RoleTableProps {
  onEditRole: (role: Role) => void
  onViewRole: (role: Role) => void
  onCreateRole: () => void
}

export function RoleTable({ onEditRole, onViewRole, onCreateRole }: RoleTableProps) {
  const { roles, loading, searchTerm, setSearch, deleteRole, deleting } = useRoles()

  const handleDeleteRole = async (roleId: string) => {
    if (window.confirm("Are you sure you want to delete this role?")) {
      await deleteRole(roleId)
    }
  }

  const getPermissionCount = (role: Role) => {
    return role.permissions.reduce((count, permission) => {
      return (
        count +
        (permission.create ? 1 : 0) +
        (permission.read ? 1 : 0) +
        (permission.update ? 1 : 0) +
        (permission.delete ? 1 : 0)
      )
    }, 0)
  }

  const getPermissionLevel = (role: Role) => {
    const totalPermissions = getPermissionCount(role)
    const maxPossible = role.permissions.length * 4 // 4 operations per resource

    if (totalPermissions === maxPossible) return { level: "Full Access", variant: "default" as const }
    if (totalPermissions > maxPossible * 0.7) return { level: "High Access", variant: "secondary" as const }
    if (totalPermissions > maxPossible * 0.3) return { level: "Medium Access", variant: "outline" as const }
    return { level: "Limited Access", variant: "destructive" as const }
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Roles & Permissions</CardTitle>
            <CardDescription>Manage user roles and access permissions ({roles.length} roles)</CardDescription>
          </div>
          <Button onClick={onCreateRole}>
            <Plus className="mr-2 h-4 w-4" />
            Create Role
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search roles..."
              value={searchTerm}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Role</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Resources</TableHead>
                <TableHead>Permissions</TableHead>
                <TableHead>Access Level</TableHead>
                <TableHead className="w-[70px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {roles.map((role) => {
                const permissionLevel = getPermissionLevel(role)
                return (
                  <TableRow key={role._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-md">
                          <Shield className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{role.name}</div>
                          <div className="text-sm text-muted-foreground">ID: {role._id}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <p className="text-sm">{role.description}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {role.permissions.slice(0, 3).map((permission, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {permission.resource}
                          </Badge>
                        ))}
                        {role.permissions.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{role.permissions.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">{getPermissionCount(role)} permissions</div>
                        <div className="text-muted-foreground">across {role.permissions.length} resources</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={permissionLevel.variant}>{permissionLevel.level}</Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0" disabled={deleting}>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => onViewRole(role)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onEditRole(role)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Role
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDeleteRole(role._id!)}
                            disabled={deleting}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Role
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
