import { EditBudgetForm } from '@/components/budgets/EditBudgetForm'
import { getBudget } from '@/src/services/budget'
import { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
    const budget = await getBudget(params.id)
    return {
        title: `CashTrackr - ${budget.name}`,
        description: `CashTrackr - ${budget.name}`,
    }
}

export default async function EditBudgetPage({ params } : {params: {id: string}}) {
    const { id } = params
    const budget = await getBudget(id)

    return (
        <>
            <div className='flex flex-col-reverse md:flex-row md:justify-between items-center'>
                <div className='w-full md:w-auto'>
                    <h1 className='font-black text-3xl lg:text-4xl text-purple-950 mb-5'>
                        Editar Presupuesto: {budget.name}
                    </h1>
                    <p className="text-base lg:text-xl font-bold">Llena el formulario y edita tu {''}
                        <span className="text-amber-500">presupuesto</span>
                    </p>
                </div>
                <Link
                    href={'/admin'}
                    className='bg-amber-500 hover:bg-amber-600 transition-colors duration-200 px-10 py-2 rounded-lg text-white font-semibold w-full md:w-auto text-center text-sm lg:text-base'
                >
                    Volver
                </Link>
            </div>

            <div className='p-10 mt-10 shadow-lg border rounded-lg'>
                <EditBudgetForm budget={budget}/>
            </div>
        </>
    )
}