"use server"

import { cookies } from "next/headers"

export async function actionLogin() {
  const cookieStore = await cookies()
  cookieStore.set("loggedIn", "something")
  return { ok: true }
}