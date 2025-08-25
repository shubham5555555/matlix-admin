"use client"

import { useState, useEffect, useCallback } from "react"
import { useToast } from "@/hooks/use-toast"

interface UseApiOptions<T> {
  initialData?: T
  onSuccess?: (data: T) => void
  onError?: (error: Error) => void
}

interface UseApiReturn<T> {
  data: T | null
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
  mutate: (newData: T) => void
}

export function useApi<T>(apiCall: () => Promise<T>, options: UseApiOptions<T> = {}): UseApiReturn<T> {
  const [data, setData] = useState<T | null>(options.initialData || null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const { toast } = useToast()

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await apiCall()
      setData(result)
      options.onSuccess?.(result)
    } catch (err) {
      const error = err instanceof Error ? err : new Error("An error occurred")
      setError(error)
      options.onError?.(error)
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }, [apiCall, options, toast])

  const mutate = useCallback((newData: T) => {
    setData(newData)
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    mutate,
  }
}

interface UseMutationOptions<T, P> {
  onSuccess?: (data: T) => void
  onError?: (error: Error) => void
  successMessage?: string
  errorMessage?: string
}

interface UseMutationReturn<T, P> {
  mutate: (params: P) => Promise<T | null>
  loading: boolean
  error: Error | null
}

export function useMutation<T, P>(
  mutationFn: (params: P) => Promise<T>,
  options: UseMutationOptions<T, P> = {},
): UseMutationReturn<T, P> {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const { toast } = useToast()

  const mutate = useCallback(
    async (params: P): Promise<T | null> => {
      try {
        setLoading(true)
        setError(null)
        const result = await mutationFn(params)
        options.onSuccess?.(result)

        if (options.successMessage) {
          toast({
            title: "Success",
            description: options.successMessage,
          })
        }

        return result
      } catch (err) {
        const error = err instanceof Error ? err : new Error("An error occurred")
        setError(error)
        options.onError?.(error)

        toast({
          title: "Error",
          description: options.errorMessage || error.message,
          variant: "destructive",
        })

        return null
      } finally {
        setLoading(false)
      }
    },
    [mutationFn, options, toast],
  )

  return {
    mutate,
    loading,
    error,
  }
}
