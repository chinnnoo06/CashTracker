"use client"

import { useFormState } from "react-dom"
import { ErrorMessage } from "../ui/ErrorMessage"
import { createBudget } from "@/actions/create-budget-action"
import { useEffect } from "react"
import { toast } from "react-toastify"
import { useRouter } from "next/navigation"
import { BudgetForm } from "./BudgetForm"

export const CreateBudgetForm = () => {
    const router = useRouter()

    const [state, dispatch] = useFormState(createBudget, {
        errors: [],
        success: ''
    })

    useEffect(() => {
        if (state.success) {
            toast.success(state.success)
            router.push('/admin')
        }
    }, [state])

    return (
        <form
            className="space-y-3"
            noValidate
            action={dispatch}
        >
            {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}

            <BudgetForm />

            <input
                type="submit"
                className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
                value='Crear Presupuesto'
            />
        </form>
    )
}
