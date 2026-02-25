import { ProgressBar } from "@/components/budgets/ProgressBar"
import { AddExpenseButton } from "@/components/expenses/AddExpenseButton"
import { ExpenseMenu } from "@/components/expenses/ExpenseMenu"
import { Amount } from "@/components/ui/Amount"
import { ModalContainer } from "@/components/ui/ModalContainer"
import { getBudget } from "@/src/services/budget"
import { formatCurrency, formatDate } from "@/src/utils"
import { ClockIcon, CurrencyDollarIcon, DocumentTextIcon } from "@heroicons/react/24/outline"
import { Metadata } from "next"
import Link from "next/link"

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
    const budget = await getBudget(params.id)
    return {
        title: `CashTrackr - ${budget.name}`,
        description: `CashTrackr - ${budget.name}`,
    }
}

export default async function BudgetDetailsPage({ params }: { params: { id: string } }) {
    const budget = await getBudget(params.id)

    const totalSpent = budget.expenses.reduce((total, expense) => +expense.amount + total, 0)
    const totalAvailable = +budget.amount - totalSpent

    const percentage = +((totalSpent / +budget.amount) * 100).toFixed(2)

    return (
        <>
            <div className='flex flex-col gap-5 lg:gap-0 md:flex-row md:justify-between items-center'>

                <div className='w-full md:w-auto'>
                    <h1 className="font-black text-3xl lg:text-4xl text-purple-950 mb-2">{budget.name}</h1>
                    <p className="text-base lg:text-xl font-bold">En este panel, Administra tus{''}
                        <span className="text-amber-500"> gastos</span>
                    </p>
                </div>
                <AddExpenseButton />
            </div>

            {budget.expenses.length ? (
                <>
                    <div className="grid grid-cols-1 lg:grid-cols-2 mt-10">
                        <div className="max-w-md mx-auto">
                            <ProgressBar
                                percentage={percentage}
                            />
                        </div>

                        <div className="flex flex-col justify-center items-center lg:items-start gap-5">
                            <Amount
                                label="Presupuesto"
                                amount={+budget.amount}
                            />
                            <Amount
                                label="Disponible"
                                amount={totalAvailable}
                            />
                            <Amount
                                label="Gastado"
                                amount={totalSpent}
                            />
                        </div>
                    </div>

                    <h1 className="font-black text-3xl lg:text-4xl text-purple-950 mt-5">
                        Gastos en este presupuesto
                    </h1>

                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 mt-10">

                        <ul role="list" className="divide-y divide-gray-200 ">
                            {budget.expenses.map((expense) => (
                                <li key={expense.id} className="flex justify-between gap-x-6 p-5">
                                    <div className="flex min-w-0 gap-x-4">
                                        <div className="min-w-0 flex-auto space-y-2">
                                            <p className="text-xl lg:text-2xl font-semibold text-gray-900">
                                                {expense.name}
                                            </p>
                                            <div className="flex items-center gap-1.5">
                                                <CurrencyDollarIcon className="w-4 h-4 text-gray-400" />
                                                <span className="text-lg font-semibold text-amber-600">
                                                    {formatCurrency(+expense.amount)}
                                                </span>
                                            </div>
                                           
                                            <div className="flex items-center gap-1.5">
                                                <ClockIcon className="w-4 h-4 text-gray-400" />
                                                <span className="text-sm text-gray-500">
                                                    Actualizado: <span className="font-medium text-gray-700">{formatDate(expense.updatedAt)}</span>
                                                </span>
                                            </div>

                                        </div>
                                    </div>

                                    <ExpenseMenu
                                        expenseId={expense.id}
                                    />
                                </li>
                            ))}
                        </ul>

                        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
                            <p className="text-sm text-gray-500">
                                Total de presupuestos: <span className="font-semibold text-gray-700">{budget.expenses.length}</span>
                            </p>
                        </div>
                    </div>

                </>
            ) : (
                <div className="text-center mt-10">
                    <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <DocumentTextIcon className="w-10 h-10 text-amber-500" />
                    </div>
                    <p className="text-gray-600 text-lg mb-2">
                        No hay presupuestos aún
                    </p>
                    <p className="text-gray-500 mb-6">
                        Comienza creando tu primer presupuesto
                    </p>
                </div>
            )}

            <ModalContainer />
        </>
    )
}
