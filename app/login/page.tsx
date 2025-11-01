import { LoginButton } from "@/components/login-button"
import { Suspense } from "react"

export default async function LoginPage() {
  return (
    <div className="flex flex-col items-center gap-y-4">
      <h1 className="text-2xl font-bold">Login Page</h1>
      <Suspense>
        <LoginButton />
      </Suspense>
    </div>
  )
}