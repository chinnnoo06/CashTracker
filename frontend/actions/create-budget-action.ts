"use server"

import getToken from "@/src/auth/token"
import { DraftBudgetSchema, ErrorResponseSchema, SuccessSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"

type TActionState = {
    errors: string[],
    success: string
}

export const createBudget = async (prevState: TActionState, formData: FormData) => {

    const budget = DraftBudgetSchema.safeParse({
        name: formData.get('name'),
        amount: formData.get('amount')
    })

    if (!budget.success) {
        const errors = budget.error.issues.map(error => error.message)
        return {
            errors,
            success: prevState.success
        }
    }

    const token = getToken()
    const url = `${process.env.API_URL}/budget`

    const req = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Origin': process.env.NEXT_PUBLIC_APP_URL as string,
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            name: budget.data.name,
            amount: budget.data.amount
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

    revalidatePath('/admin')

    return {
        errors: [],
        success: success.message
    }
}