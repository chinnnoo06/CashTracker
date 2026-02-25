import { useEffect, useState } from "react"
import { ErrorMessage } from "../ui/ErrorMessage"
import { ExpenseForm } from "./ExpenseForm"
import { TDraftExpense } from "@/src/schemas"
import { useParams, useSearchParams } from "next/navigation"
import { useFormState } from "react-dom"
import { toast } from "react-toastify"
import { DialogTitle } from "@headlessui/react"
import editExpense from "@/actions/edit-expense-action"

export const EditExpenseForm = ({ closeModal }: { closeModal: () => void }) => {
  const [expense, setExpense] = useState<TDraftExpense>()
  const { id: budgetId } = useParams()
  const searchParams = useSearchParams()
  const expenseId = searchParams.get('editExpenseId')!

  const editExpenseWithBudgetId = editExpense.bind(null, {
    budgetId: +budgetId,
    expenseId: +expenseId
  })
  const [state, dispatch] = useFormState(editExpenseWithBudgetId, {
    errors: [],
    success: ''
  })

  useEffect(() => {
    const url = `${process.env.NEXT_PUBLIC_APP_URL}/admin/api/budgets/${budgetId}/expenses/${expenseId}`
    fetch(url)
      .then(res => res.json())
      .then(data => setExpense(data.expense))
  }, [])

  useEffect(() => {
    if (state.success) {
      toast.success(state.success)
      closeModal()
    }
  }, [state])

  useEffect(() => {
    if (!Number.isInteger(+budgetId) || !Number.isInteger(+expenseId)) {
      closeModal()
    }
  }, [])

  return (
    <>
      <DialogTitle
        as="h3"
        className="font-black text-3xl lg:text-4xl text-purple-950 "
      >
        Editar Gasto
      </DialogTitle>
      <p className="text-lg lg:text-xl font-bold">Edita los detalles de un {''}
        <span className="text-amber-500">Gasto...</span>
      </p>

      {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}
      <form
        className="bg-gray-100 shadow-lg rounded-lg p-5 mt-10 border"
        noValidate
        action={dispatch}
      >
        <ExpenseForm
          expense={expense}
        />
        <input
          type="submit"
          className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
          value='Guardar Cambios'
        />
      </form>
    </>
  )
}
