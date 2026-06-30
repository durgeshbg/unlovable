import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { auth } from "@/lib/api/auth"
import { loginSchema } from "@/schemas/auth"

export function LoginPage() {
  const navigate = useNavigate()
  const login = useMutation(auth.login())
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFieldErrors({})

    const result = loginSchema.safeParse({ email, password })
    if (!result.success) {
      const errors: Record<string, string> = {}
      for (const issue of result.error.issues) {
        const key = issue.path[0]
        if (typeof key === "string") errors[key] = issue.message
      }
      setFieldErrors(errors)
      return
    }

    login.mutate(result.data, {
      onSuccess: () => navigate("/"),
    })
  }

  return (
    <div className="flex flex-1 w-full flex-col items-center justify-center">
      <div className="flex w-full max-w-sm flex-col gap-4 p-4">
        <h1 className="text-sm font-medium">Login</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-xs text-muted-foreground">
              Email
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!fieldErrors.email}
            />
            {fieldErrors.email && (
              <p className="text-xs text-destructive">{fieldErrors.email}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-xs text-muted-foreground">
              Password
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!fieldErrors.password}
            />
            {fieldErrors.password && (
              <p className="text-xs text-destructive">{fieldErrors.password}</p>
            )}
          </div>

          {login.error && (
            <p className="text-xs text-destructive">{login.error.message}</p>
          )}

          <Button type="submit" disabled={login.isPending}>
            {login.isPending ? "Logging in..." : "Login"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setEmail("durgesh@mail.com")
              setPassword("password")
            }}
          >
            Test Credentials
          </Button>
        </form>

        <p className="text-xs text-muted-foreground">
          No account?{" "}
          <Link to="/register" className="text-foreground underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}
