import { DialogTitle } from "@headlessui/react"
import { ErrorMessage } from "../ui/ErrorMessage"
import { useParams } from "next/navigation"
import { useFormState } from "react-dom"
import { useEffect } from "react"
import { toast } from "react-toastify"
import createExpense from "@/actions/create-expense-action"
import { ExpenseForm } from "./ExpenseForm"

export const AddExpenseForm = ({closeModal}: {closeModal: () => void}) => {
  const { id } = useParams()
  const createExpenseWithBudgetId = createExpense.bind(null, +id)
  const [state, dispatch] = useFormState(createExpenseWithBudgetId, {
    errors: [],
    success: ''
  })

  useEffect(() => {
    if (state.success) {
      toast.success(state.success)
      closeModal()
    }
  }, [state])

  return (
    <>
      <DialogTitle
        as="h3"
        className="font-black text-3xl lg:text-4xl text-purple-950 "
      >
        Agregar Gasto
      </DialogTitle>

      <p className="text-lg lg:text-xl font-bold">Llena el formulario y crea un {''}
        <span className="text-amber-500">gasto</span>
      </p>

      {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}
      <form
        className="bg-gray-100 shadow-lg rounded-lg p-5 mt-10 border"
        noValidate
        action={dispatch}
      >

        <ExpenseForm />

        <input
          type="submit"
          className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
          value='Registrar Gasto'
        />
      </form>
    </>
  )
}
