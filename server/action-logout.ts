"use server"

import { cookies } from "next/headers"

export async function actionLogout() {
  const cookieStore = await cookies()
  cookieStore.delete("loggedIn")
  return { ok: true }
}