import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "CashTracker - Olvidé mi Contraseña",
    description: "CashTracker - Olvidé mi Contraseña"
}

export default function ForgotPasswordPage() {
    return (
        <>
            <h1 className="font-extrabold text-5xl lg:text-6xl text-purple-950">¿Olvidaste tu Contraseña?</h1>
            <p className="text-2xl lg:text-3xl font-bold">aquí puedes <span className="text-amber-500">reestablecerla</span></p>

            <ForgotPasswordForm />

            <nav className='mt-10 flex flex-col space-y-4'>
                <Link
                    href='/auth/login'
                    className='text-center text-sm lg:text-base text-gray-500 hover:text-purple-950 transition-colors duration-200'
                >
                    ¿Ya tienes cuenta? Iniciar Sesión
                </Link>

                <Link
                    href='/auth/register'
                    className='text-center text-sm lg:text-base text-gray-500 hover:text-purple-950 transition-colors duration-200'
                >
                    ¿No tienes cuenta? Crea una
                </Link>
            </nav>
        </>
    )
}
