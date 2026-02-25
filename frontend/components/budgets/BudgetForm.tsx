import { TBudget } from '@/src/schemas'
import React from 'react'

export const BudgetForm = ({ budget } : { budget?: TBudget}) => {
    return (
        <>
            <div className="space-y-3">
                <label htmlFor="name" className="font-semibold text-base lg:text-xl">
                    Nombre Presupuesto
                </label>
                <input
                    id="name"
                    className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                    type="text"
                    placeholder="Nombre del Presupuesto"
                    name="name"
                    defaultValue={budget?.name}
                />
            </div>
            <div className="space-y-3">
                <label htmlFor="amount" className="font-semibold text-base lg:text-xl">
                    Cantidad Presupuesto
                </label>
                <input
                    type="number"
                    id="amount"
                    className="text-sm lg:text-base w-full border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950"
                    placeholder="Cantidad Presupuesto"
                    name="amount"
                    defaultValue={budget?.amount}
                />
            </div>
        </>
    )
}
