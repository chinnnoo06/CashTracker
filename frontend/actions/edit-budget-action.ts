"use server"

import getToken from "@/src/auth/token"
import { DraftBudgetSchema, ErrorResponseSchema, SuccessSchema, TBudget } from "@/src/schemas"
import { revalidatePath, revalidateTag } from "next/cache"

type TActionState = {
    errors: string[],
    success: string
}

export const editBudget = async (budgetId: TBudget['id'], prevState: TActionState, formData: FormData) => {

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
    const url = `${process.env.API_URL}/budget/${budgetId}`

    const req = await fetch(url, {
        method: 'PUT',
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

    revalidatePath('/admin') //revalida toda la ruta
    //revalidateTag('/all-budgets') // revalida solo la consulta con ese tag

    return {
        errors: [],
        success: success.message
    }
}