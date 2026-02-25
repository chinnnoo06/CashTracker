"use client"

import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { useFormState } from 'react-dom'
import { toast } from 'react-toastify'
import { BudgetForm } from './BudgetForm'
import { ErrorMessage } from '../ui/ErrorMessage'
import { editBudget } from '@/actions/edit-budget-action'
import { TBudget } from '@/src/schemas'

export const EditBudgetForm = ({ budget }: { budget: TBudget }) => {
    const router = useRouter()

    const editBudgetWithId = editBudget.bind(null, budget.id)
    const [state, dispatch] = useFormState(editBudgetWithId, {
        errors: [],
        success: ''
    })

    useEffect(() => {
        if(state.success) {
            toast.success(state.success)
            router.push('/admin')
        }
    }, [state, router])

    return (
        <form
            className="space-y-3"
            noValidate
            action={dispatch}
        >
            {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}

            <BudgetForm budget={budget} />

            <input
                type="submit"
                className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
                value='Guardar Cambios'
            />
        </form>
    )
}
