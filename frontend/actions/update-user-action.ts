"use server"

import getToken from "@/src/auth/token"
import { ErrorResponseSchema, profileSchema, SuccessSchema } from "@/src/schemas"

type TActionStateType = {
    errors: string[]
    success: string
}

export async function updateProfile(prevState: TActionStateType, formData: FormData) {
    
    const userProfile = profileSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
    })

    if(!userProfile.success) {
        return {
            errors: userProfile.error.issues.map(issue => issue.message),
            success: ''
        }
    }

    const token = getToken()
    const url = `${process.env.API_URL}/auth/user`
    const req = await fetch(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'Origin': process.env.NEXT_PUBLIC_APP_URL as string,
        },
        body: JSON.stringify({
            name: userProfile.data.name,
            email: userProfile.data.email
        })
    })

    const json = await req.json()
    
    if(!req.ok) {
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