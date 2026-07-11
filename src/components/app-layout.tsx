import { Outlet } from "react-router-dom"

import { Navbar } from "@/components/navbar"

export function AppLayout() {
  return (
    <div className="flex min-h-svh w-full flex-col">
      <Navbar />
      <main className="flex w-full flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  )
}
