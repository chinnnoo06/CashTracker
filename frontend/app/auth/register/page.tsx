import { RegisterForm } from "@/components/auth/RegisterForm";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "CashTracker - Crear Cuenta",
    description: "CashTracker - Crear Cuenta"
}

export default function RegisterPage() {
    return (
        <>
            <h1 className="font-extrabold text-5xl lg:text-6xl text-purple-950">Crea una Cuenta</h1>
            <p className="text-2xl lg:text-3xl font-bold">y controla tus <span className="text-amber-500">finanzas</span></p>

            <RegisterForm />

            <nav className='mt-10 flex flex-col space-y-4'>
                <Link
                    href='/auth/login'
                    className='text-center text-sm lg:text-base text-gray-500 hover:text-purple-950 transition-colors duration-200'
                >
                    ¿Ya tienes cuenta? Iniciar Sesión
                </Link>

                <Link
                    href='/auth/forgot-password'
                    className='text-center text-sm lg:text-base text-gray-500 hover:text-purple-950 transition-colors duration-200'
                >
                    ¿Olvidaste tu contraseña? Reestablecer
                </Link>
            </nav>
        </>
    )
}
