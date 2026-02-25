"use client"

import { register } from "@/actions/create-account-actions"
import { useFormState } from "react-dom"
import { ErrorMessage } from "../ui/ErrorMessage"
import { SuccessMessage } from "../ui/SuccessMessage"
import { useEffect, useRef } from "react"

export const RegisterForm = () => {
    const ref = useRef<HTMLFormElement>(null)
    const [state, dispatch] = useFormState(register, {
        errors: [],
        success: ''
    })

    useEffect(() => {
        if (state.success) {
            ref.current?.reset()
        }
    }, [])

    return (
        <form
            ref={ref}
            className="mt-14 space-y-5"
            noValidate
            action={dispatch}
        >
            {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}
            {state.success && <SuccessMessage key={state.success}>{state.success}</SuccessMessage>}

            <div className="flex flex-col gap-2">
                <label
                    className="font-bold text-xl lg:text-2xl"
                    htmlFor="email"
                >Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Email de Registro"
                    className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                    name="email"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label
                    className="font-bold text-xl lg:text-2xl"
                >Nombre</label>
                <input
                    type="name"
                    placeholder="Nombre de Registro"
                    className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                    name="name"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label
                    className="font-bold text-xl lg:text-2xl"
                >Password</label>
                <input
                    type="password"
                    placeholder="Password de Registro"
                    className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                    name="password"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label
                    className="font-bold text-xl lg:text-2xll"
                >Repetir Password</label>
                <input
                    id="password_confirmation"
                    type="password"
                    placeholder="Repite Password de Registro"
                    className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                    name="password_confirmation"
                />
            </div>

            <input
                type="submit"
                value='Registrarme'
                className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
            />
        </form>
    )
}
