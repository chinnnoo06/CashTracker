"use server"

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { ErrorResponseSchema, LoginSchema } from "@/src/schemas"

type TActionStateType = {
    errors: string[]
}

export async function authenticateUser(prevState: TActionStateType, formData: FormData) {

    const loginCredentials = {
        email: formData.get('email'),
        password: formData.get('password')
    }

    const auth = LoginSchema.safeParse(loginCredentials)

    if (!auth.success) {
        return {
            errors: auth.error.issues.map(issue => issue.message)
        }
    }

    // confirmar el usuario
    const url = `${process.env.API_URL}/auth/login`
    const req = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Origin': process.env.NEXT_PUBLIC_APP_URL as string
        },
        body: JSON.stringify({
            password: auth.data.password,
            email: auth.data.email
        })
    })

    const json = await req.json()

    if (!req.ok) {
        const { error } = ErrorResponseSchema.parse(json)
        return {
            errors: [error]
        }
    }

    // Setear Cookies
    cookies().set({
        name: 'CASHTRACKER_TOKEN',
        value: json.token,
        httpOnly: true,
        path: '/'
    })

    redirect('/admin')
}