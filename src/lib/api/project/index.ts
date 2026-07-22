import { queryOptions } from "@tanstack/react-query"
import { projectKeys } from "./keys"
import type { Project } from "@/schemas/project"
import { http } from "../client"

const base = "api/project"

export const project = {
  keys: projectKeys,

  files: () =>
    queryOptions({
      queryKey: projectKeys.files(),
      queryFn: async () => {
        const { data } = await http.get(`${base}/files`)

        if (!data) {
          return []
        }

        return data as Project
      },
    }),
}
