"use server"

import { ErrorResponseSchema, RegisterSchema, SuccessSchema } from "@/src/schemas"

type TActionState = {
    errors: string[],
    success: string
}

export const register = async (prevState: TActionState, formData: FormData) => {
    
    const registerData = {
        email: formData.get('email'),
        name: formData.get('name'),
        password: formData.get('password'),
        password_confirmation: formData.get('password_confirmation')
    }

    const register = RegisterSchema.safeParse(registerData)

    if (!register.success) {
        const errors = register.error.issues.map(error => error.message)
        return {
            errors,
            success: prevState.success
        }
    }

    const url = `${process.env.API_URL}/auth/create-account`

    const req = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Origin': process.env.NEXT_PUBLIC_APP_URL as string
        },
        body: JSON.stringify({
            name: register.data.name,
            password: register.data.password,
            email: register.data.email
        })
    })

    const json = await req.json()

    if(req.status === 409) {
        const { error } = ErrorResponseSchema.parse(json)

        return {
            errors: [error],
            success: ''
        }
    }

    const success = SuccessSchema.parse(json)

    return {
        errors: [],
        success: success.message
    }
}