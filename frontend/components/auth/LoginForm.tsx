"use client"

import { authenticateUser } from "@/actions/authenticate-user-action"
import { useFormState } from "react-dom"
import { ErrorMessage } from "../ui/ErrorMessage"

export const LoginForm = () => {
    const [state, dispatch] = useFormState(authenticateUser, {
        errors: []
    })

    return (
        <>
            <form
                action={dispatch}
                className="mt-14 space-y-5"
                noValidate
            >
                 {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}

                <div className="flex flex-col gap-2">
                    <label
                        className="font-bold text-xl lg:text-2xl"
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
                    >Password</label>

                    <input
                        type="password"
                        placeholder="Password de Registro"
                        className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                        name="password"
                    />
                </div>

                <input
                    type="submit"
                    value='Iniciar Sesión'
                    className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
                />
            </form>
        </>
    )
}