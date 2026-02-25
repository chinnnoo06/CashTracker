"use client"

import { TUser } from "@/src/schemas"
import { useEffect } from "react"
import { useFormState } from "react-dom"
import { toast } from "react-toastify"
import { ErrorMessage } from "../ui/ErrorMessage"
import { updateProfile } from "@/actions/update-user-action"

export const ProfileForm = ({ user }: { user: TUser }) => {
    const [state, dispatch] = useFormState(updateProfile, {
        errors: [],
        success: ''
    })

    useEffect(() => {
        if (state.success) {
            toast.success(state.success)
        }
    }, [state])

    return (
        <>
            <form
                action={dispatch}
                className=" mt-10 space-y-5"
                noValidate
            >
                {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}

                <div className="flex flex-col gap-5">
                    <label
                        className="font-semibold text-base lg:text-x"
                    >Nombre</label>
                    <input
                        type="name"
                        placeholder="Tu Nombre"
                        className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                        name="name"
                        defaultValue={user.name}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <label
                        className="font-semibold text-base lg:text-x"
                    >Email</label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Tu Email"
                        className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                        name="email"
                        defaultValue={user.email}
                    />
                </div>

                <input
                    type="submit"
                    value='Guardar Cambios'
                    className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
                />
            </form>
        </>
    )
}
