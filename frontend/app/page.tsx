import { Footer } from "@/components/ui/Footer";
import Logo from "@/components/ui/Logo";
import Link from "next/link";

export default function Home() {
  return (
    <>

      <header className=" bg-purple-950 py-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center px-3 gap-5 sm:gap-0">
          <div className="w-52 lg:w-72">
            <Logo />
          </div>
          <nav className="flex flex-col sm:flex-row sm:justify-end gap-5 w-full ">
            <Link
              href='/auth/login'
              className="font-bold text-white hover:text-amber-500 uppercase text-xs lg:text-sm text-center"
            >Iniciar Sesión</Link>
            <Link
              href='/auth/register'
              className="font-bold text-white hover:text-amber-500 uppercase text-xs lg:text-sm text-center"
            >Registrarme</Link>
          </nav>
        </div>
      </header>

      <main className=" max-w-6xl mx-auto px-3 space-y-5 my-10">
        <h1 className="font-black text-4xl lg:text-5xl text-purple-950">Administrador de Gastos</h1>
        <p className="text-2xl lg:text-3xl font-bold">controla tus <span className="text-amber-500">finanzas</span></p>
        <p className="text-base lg:text-lg">Domina tus finanzas con nuestro Administrador de Gastos. Simplifica la gestión de tus ingresos y egresos en un solo lugar, de manera intuitiva y eficiente. Toma el control total de tus finanzas personales o empresariales con nuestra plataforma fácil de usar.</p>

        <h2 className="font-black text-3xl lg:text-4xl text-purple-950 ">Ventajas de CashTrackr</h2>

        <ol className="grid grid-cols-1 gap-5 items-start">
          <li className="p-5 shadow-lg text-base lg:text-lg rounded-lg">
            <span className="text-purple-950 font-extrabold">Organización sin Esfuerzo: </span>
            Clasifica y visualiza tus gastos de forma clara y ordenada, sin complicaciones con nuestro panel amigable y fácil de usar.
          </li>
          <li className="p-5 shadow-lg text-base lg:text-lg rounded-lg">
            <span className="text-purple-950 font-extrabold">Presupuestación Inteligente: </span>
            Establece objetivos financieros realistas y sigue tu progreso con nuestras herramientas de presupuestación inteligente.
          </li>
          <li className="p-5 shadow-lg text-base lg:text-lg rounded-lg">
            <span className="text-purple-950 font-extrabold">Acceso en cualquier lugar: </span>
            Nuestra plataforma está disponible para que puedas gestionar tus finanzas desde donde te encuentres.
          </li>
          <li className="p-5 shadow-lg text-base lg:text-lg rounded-lg">
            <span className="text-purple-950 font-extrabold">Seguridad Garantizada: </span>
            Protegemos tus datos con los más altos estándares de seguridad, para que puedas utilizar nuestra plataforma con total tranquilidad.
          </li>
        </ol>

        <nav className="flex flex-col lg:flex-row lg:justify-between gap-5 pt-10 max-w-3xl mx-auto ">
          <Link
            href="/auth/register"
            className="text-center text-sm lg:text-base text-gray-500 hover:text-purple-950 transition-colors duration-200 uppercase"
          >¿No tienes cuenta? Crea una</Link>
          <Link
            href="/auth/login"
            className="text-center text-sm lg:text-base text-gray-500 hover:text-purple-950 transition-colors duration-200 uppercase"
          >¿Ya tienes cuenta? Iniciar Sesión</Link>
        </nav>
      </main>



      <Footer />
    </>
  );
}