"use server"

import getToken from "@/src/auth/token"
import { TBudget, ErrorResponseSchema, TExpense, SuccessSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"

type TBudgetAndExpenseIdType = {
    budgetId: TBudget['id']
    expenseId: TExpense['id']
}

type TActionStateType = {
    errors: string[]
    success: string
}

export default async function deleteExpense(
    { budgetId, expenseId }: TBudgetAndExpenseIdType,
    prevState: TActionStateType
) {

    const token = getToken()
    const url = `${process.env.API_URL}/budget/${budgetId}/expenses/${expenseId}`
    const req = await fetch(url, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Origin': process.env.NEXT_PUBLIC_APP_URL as string,
        }
    })

    const json = await req.json()

    if (!req.ok) {
        const { error } = ErrorResponseSchema.parse(json)
        return {
            errors: [error],
            success: ''
        }
    }

    const success = SuccessSchema.parse(json)

    revalidatePath(`/admin/budgets/${budgetId}`)

    return {
        errors: [],
        success: success.message
    }
}