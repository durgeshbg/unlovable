import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { auth } from "@/lib/api/auth"
import { registerSchema } from "@/schemas/auth"

export function RegisterPage() {
  const navigate = useNavigate()
  const register = useMutation(auth.register())
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFieldErrors({})

    const input = {
      email,
      password,
      ...(name.trim() ? { name: name.trim() } : {}),
    }

    const result = registerSchema.safeParse(input)
    if (!result.success) {
      const errors: Record<string, string> = {}
      for (const issue of result.error.issues) {
        const key = issue.path[0]
        if (typeof key === "string") errors[key] = issue.message
      }
      setFieldErrors(errors)
      return
    }

    register.mutate(result.data, {
      onSuccess: () => navigate("/"),
    })
  }

  return (
    <div className="mx-auto flex flex-1 w-full max-w-sm flex-col justify-center gap-4 p-4">
      <h1 className="text-sm font-medium">Register</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-xs text-muted-foreground">
            Name
          </label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!fieldErrors.name}
          />
          {fieldErrors.name && (
            <p className="text-xs text-destructive">{fieldErrors.name}</p>
          )}
        </div>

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

        {register.error && (
          <p className="text-xs text-destructive">{register.error.message}</p>
        )}

        <Button type="submit" disabled={register.isPending}>
          {register.isPending ? "Creating account..." : "Register"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setName("Durgesh")
            setEmail("durgesh@mail.com")
            setPassword("password")
          }}
        >
          Test Credentials
        </Button>
      </form>

      <p className="text-xs text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="text-foreground underline">
          Login
        </Link>
      </p>
    </div>
  )
}
