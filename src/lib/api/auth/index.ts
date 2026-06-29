import { mutationOptions, queryOptions } from "@tanstack/react-query"

import { clearAuthToken, getAuthToken, setAuthToken } from "@/lib/auth-storage"
import { queryClient } from "@/lib/query-client"
import {
  authTokenResponseSchema,
  type LoginInput,
  meResponseSchema,
  type RegisterInput,
} from "@/schemas/auth"

import { http } from "../client"
import { authKeys } from "./keys"

const base = "/api/auth"

export const auth = {
  keys: authKeys,

  me: () =>
    queryOptions({
      queryKey: authKeys.me(),
      queryFn: async () => {
        const { data } = await http.get(`${base}/me`)
        return meResponseSchema.parse(data).user
      },
      enabled: !!getAuthToken(),
    }),

  login: () =>
    mutationOptions({
      mutationKey: [...authKeys.all, "login"],
      mutationFn: async (input: LoginInput) => {
        const { data } = await http.post(`${base}/login`, input)
        return authTokenResponseSchema.parse(data)
      },
      onSuccess: (data) => {
        setAuthToken(data.token)
        queryClient.setQueryData(authKeys.me(), data.user)
      },
    }),

  register: () =>
    mutationOptions({
      mutationKey: [...authKeys.all, "register"],
      mutationFn: async (input: RegisterInput) => {
        const { data } = await http.post(`${base}/register`, input)
        return authTokenResponseSchema.parse(data)
      },
      onSuccess: (data) => {
        setAuthToken(data.token)
        queryClient.setQueryData(authKeys.me(), data.user)
      },
    }),

  logout: () => {
    clearAuthToken()
    queryClient.invalidateQueries()
  },
}
