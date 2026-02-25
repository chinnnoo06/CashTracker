"use server"

import { redirect } from "next/navigation"
import { cookies } from "next/headers"


export const logout = async () => {
    cookies().delete('CASHTRACKER_TOKEN')
    redirect('/auth/login')
}