import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { Suspense } from "react"

async function LoginRequired({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const loggedIn = cookieStore.get("loggedIn")
  if (!loggedIn) {
    redirect("/login?redirect=/protected")
  }
  return children
}

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <LoginRequired>{children}</LoginRequired>
    </Suspense>
  )
}
