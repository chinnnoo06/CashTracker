import { BudgetMenu } from '@/components/budgets/BudgetMenu'
import { DeleteBudgetModal } from '@/components/budgets/DeleteBudgetModal'
import getToken from '@/src/auth/token'
import { BudgetsAPIResponseSchema } from '@/src/schemas'
import { formatCurrency, formatDate } from '@/src/utils'
import { ClockIcon, CurrencyDollarIcon, DocumentTextIcon, PlusIcon } from '@heroicons/react/24/outline'
import { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

export const metadata: Metadata = {
    title: "CashTracker - Panel de Administración",
    description: "CashTracker - Panel de Administración"
}

async function getUserBudgets() {
    const token = getToken()
    const url = `${process.env.API_URL}/budget`
    const req = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Origin': process.env.NEXT_PUBLIC_APP_URL as string,
        },
        next: {
            tags: ['all-budgets']
        }
    })
    const json = await req.json()
    const budgets = BudgetsAPIResponseSchema.parse(json.budgets)
    return budgets

}

export default async function AdminPage() {
    const budgets = await getUserBudgets()

    return (
        <>
            <div className='flex flex-col gap-5 md:gap-0 md:flex-row md:justify-between items-center'>
                <div className='w-full md:w-auto'>
                    <h1 className="font-black text-3xl lg:text-4xl text-purple-950 mb-2">Mis Presupuestos</h1>
                    <p className="text-base lg:text-xl font-bold">Maneja y administra tus {''}
                        <span className="text-amber-500">presupuestos</span>
                    </p>
                </div>
                <Link
                    href={'/admin/budgets/new'}
                    className='flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 transition-colors duration-200 px-10 py-2 rounded-lg text-white font-semibold w-full md:w-auto text-center text-sm lg:text-base'
                >
                    <PlusIcon className='w-6 h-6'/>
                    Crear Presupuesto
                </Link>
            </div>

              {budgets.length ? (
                <>
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 mt-10">
                        
                        <ul role="list" className="divide-y divide-gray-200">
                            {budgets.map((budget) => (
                                <li key={budget.id} className="group hover:bg-gray-50 transition-colors duration-200">
                                    <div className="flex items-center justify-between p-5">
                                        {/* Información Principal */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                                                    <DocumentTextIcon className="w-5 h-5 text-amber-600" />
                                                </div>
                                                <Link 
                                                    href={`/admin/budgets/${budget.id}`}
                                                    className="text-xl font-bold text-gray-900 hover:text-amber-600 transition-colors duration-200"
                                                >
                                                    {budget.name}
                                                </Link>
                                            </div>
                                            
                                            <div className="flex flex-wrap items-center gap-4 ml-13">
                                               
                                                <div className="flex items-center gap-1.5">
                                                    <CurrencyDollarIcon className="w-4 h-4 text-gray-400" />
                                                    <span className="text-lg font-semibold text-amber-600">
                                                        {formatCurrency(+budget.amount)}
                                                    </span>
                                                </div>
                                                
                                                <div className="flex items-center gap-1.5">
                                                    <ClockIcon className="w-4 h-4 text-gray-400" />
                                                    <span className="text-sm text-gray-500">
                                                        Actualizado: <span className="font-medium text-gray-700">{formatDate(budget.updatedAt)}</span>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Menú de Acciones */}
                                        <div className="flex items-center gap-2 ml-4">
                                            <BudgetMenu budgetId={budget.id} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
                            <p className="text-sm text-gray-500">
                                Total de presupuestos: <span className="font-semibold text-gray-700">{budgets.length}</span>
                            </p>
                        </div>
                    </div>
                    
                    <DeleteBudgetModal />
                </>
            ) : (
                <div className="text-center py-16 bg-white rounded-xl shadow-lg border border-gray-200">
                    <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <DocumentTextIcon className="w-10 h-10 text-amber-500" />
                    </div>
                    <p className="text-gray-600 text-lg mb-2">
                        No hay presupuestos aún
                    </p>
                    <p className="text-gray-500 mb-6">
                        Comienza creando tu primer presupuesto
                    </p>
                    <Link
                        href={'/admin/budgets/new'}
                        className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 transition-all duration-200 px-6 py-2.5 rounded-lg text-white font-semibold text-sm shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                    >
                        <span>+</span> Crear Presupuesto
                    </Link>
                </div>
            )}
        </>
    )
}
