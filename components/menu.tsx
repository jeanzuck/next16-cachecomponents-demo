import { cookies } from "next/headers"
import Link from "next/link"
import { LogoutButton } from "./logout-button"

export async function Menu() {
  const cookieStore = await cookies()
  const loggedIn = cookieStore.get("loggedIn")
  return (
    <div className="flex gap-3 items-center p-4">
      <Link href="/">Home</Link>
      <Link href="/protected">Protected</Link>
      <Link href="/login">Login</Link>
      {loggedIn && <LogoutButton />}
    </div>
  )
}