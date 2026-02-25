"use client"

import { forgotPassword } from "@/actions/forgot-password-action"
import { useFormState } from "react-dom"
import { ErrorMessage } from "../ui/ErrorMessage"
import { SuccessMessage } from "../ui/SuccessMessage"

export default function ForgotPasswordForm() {
    const [state, dispatch] = useFormState(forgotPassword, {
        errors: [],
        success: ''
    })

    return (
        <form
            action={dispatch}
            className=" mt-14 space-y-5"
            noValidate
        >
            {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}
            {state.success && <SuccessMessage key={state.success}>{state.success}</SuccessMessage>}

            <div className="flex flex-col gap-2 mb-10">
                <label
                    className="font-bold text-xl lg:text-2xl"
                >Email</label>

                <input
                    type="email"
                    placeholder="Email de Registro"
                    className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                    name="email"
                />
            </div>

            <input
                type="submit"
                value='Enviar Instrucciones'
                className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
            />
        </form>
    )
}