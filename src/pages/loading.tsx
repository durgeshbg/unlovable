import { Loader } from "lucide-react"

export function LoadingPage() {
  return (
    <div className="mx-auto flex h-screen w-full max-w-sm flex-col items-center justify-center gap-4 p-4">
      <span className="flex items-center gap-2">
        <Loader className="animate-spin" />
        <p className="text-sm text-muted-foreground">Loading...</p>
      </span>
    </div>
  )
}
