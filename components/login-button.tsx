"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { actionLogin } from "@/server/action-login"

export function LoginButton() {
  const router = useRouter()
  const searchParams = useSearchParams()

  async function handleLogin() {
    const result = await actionLogin()
    if (result.ok) {
      router.push(searchParams.get("redirect") || "/")
    }
  }

  return <button className="px-2 bg-blue-500 text-white rounded" onClick={handleLogin}>Login</button>
}