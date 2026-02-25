"use server"

import getToken from "@/src/auth/token"
import { TBudget, DraftExpenseSchema, ErrorResponseSchema, TExpense, SuccessSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"

type TBudgetAndExpenseIdType = {
    budgetId: TBudget['id']
    expenseId: TExpense['id']
}

type TActionStateType = {
    errors: string[]
    success: string
}

export default async function editExpense(
    { budgetId, expenseId }: TBudgetAndExpenseIdType,
    prevState: TActionStateType,
    formData: FormData
) {

    const expense = DraftExpenseSchema.safeParse({
        name: formData.get('name'),
        amount: formData.get('amount')
    })

    if (!expense.success) {
        return {
            errors: expense.error.issues.map(issue => issue.message),
            success: ''
        }
    }

    // Actualizar el gasto
    const token = getToken()
    const url = `${process.env.API_URL}/budget/${budgetId}/expenses/${expenseId}`
    const req = await fetch(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'Origin': process.env.NEXT_PUBLIC_APP_URL as string,
        },
        body: JSON.stringify({
            name: expense.data.name,
            amount: expense.data.amount,
        })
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