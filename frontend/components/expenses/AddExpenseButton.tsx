"use client"

import { PlusIcon } from "@heroicons/react/24/outline"
import { useRouter } from "next/navigation"

export const AddExpenseButton = () => {

  const router = useRouter()

  return (
    <button
      type="button"
      className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 transition-colors duration-200 px-10 py-2 rounded-lg text-white font-semibold w-full md:w-auto text-center text-sm lg:text-base cursor-pointer"
      onClick={() => router.push(location.pathname + '?addExpense=true&showModal=true')}
    >
      <PlusIcon className='w-6 h-6' />
      Agregar Gasto
    </button>
  )
}
