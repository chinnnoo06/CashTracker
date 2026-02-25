import { resetPassword } from "@/actions/reset-password-action"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useFormState } from "react-dom"
import { toast } from "react-toastify"
import { ErrorMessage } from "../ui/ErrorMessage"

export const ResetPasswordForm = ({ token }: { token: string }) => {
  const router = useRouter()

  const resetPasswordWithToken = resetPassword.bind(null, token)
  const [state, dispatch] = useFormState(resetPasswordWithToken, {
    errors: [],
    success: ''
  })

  useEffect(() => {
    if (state.success) {
      toast.success(state.success, {
        onClose: () => {
          router.push('/auth/login')
        },
        onClick: () => {
          router.push('/auth/login')
        },
      })
    }
  }, [state, router])

  return (
    <form
      action={dispatch}
      className=" mt-14 space-y-5"
      noValidate
    >
      {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}

      <div className="flex flex-col gap-5">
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

      <div className="flex flex-col gap-5">
        <label
          className="font-bold text-xl lg:text-2xl"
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
        value='Guardar Password'
        className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
      />
    </form>
  )
}