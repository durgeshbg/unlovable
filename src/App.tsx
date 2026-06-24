import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export function App() {
  const [message, setMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value)
  }

  return (
    <div className="flex min-h-dvh gap-1 p-2">
      <div className="w-1/3 border p-1">
        <div className="flex gap-1">
          <Input
            value={message}
            onChange={handleChange}
            placeholder="Build a todo app..."
          />
          <Button>Submit</Button>
        </div>
      </div>
      <div className="w-2/3 border p-1">
        <p>Content goes here</p>
      </div>
    </div>
  )
}

export default App
