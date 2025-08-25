"use client"

import { useCallback, useEffect } from "react"
import type { Role } from "@/lib/api"
import { useApp } from "@/contexts/app-context"
import { useMutation } from "./use-api"

export function useRoles() {
  const {
    state: { roles },
    setRoles,
    addRole,
    updateRole,
    deleteRole,
    setRolesLoading,
    setRolesError,
    setRolesSearch,
  } = useApp()

  // Fetch roles
  const fetchRoles = useCallback(async () => {
    try {
      setRolesLoading(true)
      setRolesError(null)

      // Mock data for demonstration - replace with real API call
      const mockRoles: Role[] = [
        {
          _id: "1",
          name: "Super Admin",
          description: "Full system access with all permissions",
          permissions: [
            { resource: "products", create: true, read: true, update: true, delete: true },
            { resource: "users", create: true, read: true, update: true, delete: true },
            { resource: "roles", create: true, read: true, update: true, delete: true },
            { resource: "orders", create: true, read: true, update: true, delete: true },
            { resource: "analytics", create: false, read: true, update: false, delete: false },
          ],
        },
        {
          _id: "2",
          name: "Product Manager",
          description: "Manage products and inventory",
          permissions: [
            { resource: "products", create: true, read: true, update: true, delete: true },
            { resource: "users", create: false, read: true, update: false, delete: false },
            { resource: "roles", create: false, read: true, update: false, delete: false },
            { resource: "orders", create: false, read: true, update: true, delete: false },
            { resource: "analytics", create: false, read: true, update: false, delete: false },
          ],
        },
        {
          _id: "3",
          name: "Customer Support",
          description: "Handle customer inquiries and orders",
          permissions: [
            { resource: "products", create: false, read: true, update: false, delete: false },
            { resource: "users", create: false, read: true, update: true, delete: false },
            { resource: "roles", create: false, read: false, update: false, delete: false },
            { resource: "orders", create: false, read: true, update: true, delete: false },
            { resource: "analytics", create: false, read: false, update: false, delete: false },
          ],
        },
        {
          _id: "4",
          name: "Viewer",
          description: "Read-only access to basic information",
          permissions: [
            { resource: "products", create: false, read: true, update: false, delete: false },
            { resource: "users", create: false, read: true, update: false, delete: false },
            { resource: "roles", create: false, read: false, update: false, delete: false },
            { resource: "orders", create: false, read: true, update: false, delete: false },
            { resource: "analytics", create: false, read: false, update: false, delete: false },
          ],
        },
      ]

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800))

      setRoles(mockRoles)
    } catch (error) {
      setRolesError(error instanceof Error ? error.message : "Failed to fetch roles")
    } finally {
      setRolesLoading(false)
    }
  }, [setRoles, setRolesLoading, setRolesError])

  // Create role mutation
  const createRoleMutation = useMutation(
    async (roleData: Omit<Role, "_id">) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const newRole: Role = {
        ...roleData,
        _id: Date.now().toString(),
      }
      return newRole
    },
    {
      onSuccess: (role) => {
        addRole(role)
      },
      successMessage: "Role created successfully",
      errorMessage: "Failed to create role",
    },
  )

  // Update role mutation
  const updateRoleMutation = useMutation(
    async ({ id, data }: { id: string; data: Partial<Role> }) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const updatedRole: Role = {
        ...roles.items.find((r) => r._id === id)!,
        ...data,
      }
      return updatedRole
    },
    {
      onSuccess: (role) => {
        updateRole(role)
      },
      successMessage: "Role updated successfully",
      errorMessage: "Failed to update role",
    },
  )

  // Delete role mutation
  const deleteRoleMutation = useMutation(
    async (roleId: string) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return roleId
    },
    {
      onSuccess: (roleId) => {
        deleteRole(roleId)
      },
      successMessage: "Role deleted successfully",
      errorMessage: "Failed to delete role",
    },
  )

  // Load roles on mount
  useEffect(() => {
    if (roles.items.length === 0 && !roles.loading) {
      fetchRoles()
    }
  }, [fetchRoles, roles.items.length, roles.loading])

  // Filtered roles based on search
  const filteredRoles = roles.items.filter(
    (role) =>
      role.name.toLowerCase().includes(roles.searchTerm.toLowerCase()) ||
      role.description.toLowerCase().includes(roles.searchTerm.toLowerCase()),
  )

  return {
    roles: filteredRoles,
    loading: roles.loading,
    error: roles.error,
    searchTerm: roles.searchTerm,
    // Actions
    refetch: fetchRoles,
    setSearch: setRolesSearch,
    // Mutations
    createRole: createRoleMutation.mutate,
    updateRole: (id: string, data: Partial<Role>) => updateRoleMutation.mutate({ id, data }),
    deleteRole: deleteRoleMutation.mutate,
    // Mutation states
    creating: createRoleMutation.loading,
    updating: updateRoleMutation.loading,
    deleting: deleteRoleMutation.loading,
  }
}
