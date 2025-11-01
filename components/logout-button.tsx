"use client"

import { useRouter } from "next/navigation"
import { actionLogout } from "@/server/action-logout"

export function LogoutButton() {
  const router = useRouter()

  async function handleLogout() {
    const result = await actionLogout()
    if (result.ok) {
      router.refresh()
    }
  }

  return <button className="px-2 bg-red-500 text-white rounded" onClick={handleLogout}>Logout</button>
}