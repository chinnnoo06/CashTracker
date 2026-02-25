import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className='space-y-5'>
        <h1 className="font-black text-3xl lg:text-4xl text-purple-950 my-5">No Encontrado</h1>
        <p className="text-base lg:text-xl font-bold">El Presupuesto que intentas acceder {''} <span className="text-amber-500">no existe</span></p>
        <Link href="/admin" className='bg-amber-500 hover:bg-amber-600 transition-colors duration-200 px-10 py-2 rounded-lg text-white font-semibold w-full md:w-auto text-center text-sm lg:text-base inline-block'>Ir a Presupuestos</Link>
    </div>
  )
}