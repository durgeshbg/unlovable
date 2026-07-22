import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { Navigate } from "react-router-dom"

import { ProjectEditor } from "@/components/project-editor"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { auth } from "@/lib/api/auth"
import { getAuthToken } from "@/lib/auth-storage"
import { LoadingPage } from "./loading"
import { project } from "@/lib/api/project"

export function HomePage() {
  const hasToken = !!getAuthToken()
  const [message, setMessage] = useState("")

  const { data: user, isLoading } = useQuery(auth.me())
  const { data: files, isFetching: isFilesFetching } = useQuery(project.files())

  if (isLoading) {
    return <LoadingPage />
  }

  if (!hasToken || !user) {
    return <Navigate to="/login" />
  }

  return (
    <div className="flex w-full gap-4 px-8 py-4">
      <div className="flex h-[90vh] w-1/3 flex-col gap-2 border p-4">
        <div className="mt-auto flex w-full gap-2">
          <Input
            placeholder="Build a todo app..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button>Send</Button>
        </div>
      </div>
      <div className="flex h-[90vh] min-w-0 flex-1 overflow-hidden border">
        {isFilesFetching || !files ? (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-sm text-muted-foreground">
              Loading files...
            </span>
          </div>
        ) : (
          <ProjectEditor files={files} />
        )}
      </div>
    </div>
  )
}
