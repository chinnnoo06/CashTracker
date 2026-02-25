import { TDraftExpense } from "@/src/schemas"

type TExpenseFormProps = {
    expense?: TDraftExpense
}

export const ExpenseForm = ({expense} : TExpenseFormProps) => {
      
    return (
        <>
            <div className="mb-5">
                <label htmlFor="name" className="font-semibold text-base lg:text-xl">
                    Nombre Gasto
                </label>
                <input
                    id="name"
                    className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                    type="text"
                    placeholder="Nombre del Gasto"
                    name="name"
                    defaultValue={expense?.name}
                />
            </div>

            <div className="mb-5">
                <label htmlFor="amount" className="font-semibold text-base lg:text-xl">
                    Cantidad Gasto
                </label>
                <input
                    id="amount"
                    className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                    type="number"
                    placeholder="Cantidad Gasto"
                    name="amount"
                    defaultValue={expense?.amount}
                />
            </div>
        </>
    )
}
