"use client"

import { useFormState } from "react-dom"
import { useEffect, useRef } from "react"
import { toast } from "react-toastify"
import { ErrorMessage } from "../ui/ErrorMessage"
import { updatePassword } from "@/actions/update-password-action"

export const ChangePasswordForm = () => {

    const ref = useRef<HTMLFormElement>(null)
    const [state, dispatch ] = useFormState(updatePassword, {
        errors: [],
        success: ''
    })

    useEffect(() => {
        if(state.success) {
            toast.success(state.success)
            ref.current?.reset()
        }
    }, [state])

  return (
    <>
      <form
        className="mt-10 space-y-5"
        noValidate
        action={dispatch}
        ref={ref}
      >
        {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}

        <div className="flex flex-col gap-5">
          <label
            className="font-semibold text-base lg:text-xl"
            htmlFor="current_password"
          >Password Actual</label>
          <input
            id="current_password"
            type="password"
            placeholder="Password Actual"
            className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
            name="current_password"
          />
        </div>
        <div className="flex flex-col gap-5">
          <label
            className="font-semibold text-base lg:text-xl"
            htmlFor="password"
          >Nuevo Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password de Registro"
            className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
            name="password"
          />
        </div>
        <div className="flex flex-col gap-5">
          <label
            htmlFor="password_confirmation"
            className="font-semibold text-base lg:text-xl"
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
          value='Cambiar Password'
          className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
        />
      </form>
    </>
  )
}