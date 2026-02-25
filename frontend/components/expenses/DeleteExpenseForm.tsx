import deleteExpense from "@/actions/delete-expense-action."
import { DialogTitle } from "@headlessui/react"
import { useParams, useSearchParams } from "next/navigation"
import { useFormState } from "react-dom"
import { ErrorMessage } from "../ui/ErrorMessage"
import { useEffect } from "react"
import { toast } from "react-toastify"

export const DeleteExpenseForm = ({ closeModal }: { closeModal: () => void }) => {
  const { id: budgetId } = useParams()
  const searchParams = useSearchParams()
  const expenseId = searchParams.get('deleteExpenseId')!

  const deleteExpenseWithBudgetId = deleteExpense.bind(null, {
    budgetId: +budgetId,
    expenseId: +expenseId
  })
  const [state, dispatch] = useFormState(deleteExpenseWithBudgetId, {
    errors: [],
    success: ''
  })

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
        Eliminar Gasto
      </DialogTitle>
      <p className="text-lg lg:text-xl font-bold">Confirma para eliminar, {''}
        <span className="text-amber-500">el gasto</span>
      </p>
      <p className='text-gray-600 text-xs lg:text-sm'>(Un gasto eliminado no se puede recuperar)</p>

      {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}

      <div className="grid grid-cols-2 gap-5 mt-10">
        <button
          className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
          onClick={closeModal}
        >Cancelar</button>
        <button
          type='button'
          className="bg-red-500 hover:bg-red-600 w-full p-3 rounded-lg text-white font-extrabold text-base lg:text-lg cursor-pointer block transition-colors duration-200"
          onClick={() => dispatch()}
        >Eliminar</button>
      </div>
    </>
  )
}
