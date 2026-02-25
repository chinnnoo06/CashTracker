"use server"

import getToken from "@/src/auth/token"
import { TBudget, ErrorResponseSchema, PasswordValidationSchema, SuccessSchema } from "@/src/schemas"

type TActionStateType = {
    errors: string[]
    success: string
}

export async function deleteBudget(budgetId: TBudget['id'], prevState: TActionStateType, formData: FormData) {
    const currentPassword = PasswordValidationSchema.safeParse(formData.get('password'))

    if (!currentPassword.success) {
        return {
            errors: currentPassword.error.issues.map(issue => issue.message),
            success: ''
        }
    }

    // Comprobar password
    const token = getToken()
    const checkPasswordUrl = `${process.env.API_URL}/auth/check-password`

    const checkPasswordReq = await fetch(checkPasswordUrl, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Origin': process.env.NEXT_PUBLIC_APP_URL as string,
        },
        body: JSON.stringify({
            password: currentPassword.data
        })
    })

    const checkPasswordJson = await checkPasswordReq.json()

    if (!checkPasswordReq.ok) {
        const { error } = ErrorResponseSchema.parse(checkPasswordJson)
        return {
            errors: [error],
            success: ''
        }
    }

    // Eliminar Presupuesto
    const deleteBudgetUrl = `${process.env.API_URL}/budget/${budgetId}`

    const deleteBudgetReq = await fetch(deleteBudgetUrl, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Origin': process.env.NEXT_PUBLIC_APP_URL as string,
        },
    })

    const deleteBudgetJson = await deleteBudgetReq.json()

    if (!deleteBudgetReq.ok) {
        const { error } = ErrorResponseSchema.parse(deleteBudgetJson)
        return {
            errors: [error],
            success: ''
        }
    }

    const success = SuccessSchema.parse(deleteBudgetJson)

    return {
        errors: [],
        success: success.message
    }
}