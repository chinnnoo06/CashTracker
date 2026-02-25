import { AdminMenu } from "@/components/ui/AdminMenu";
import { Footer } from "@/components/ui/Footer";
import Logo from "@/components/ui/Logo";
import ToastNotification from "@/components/ui/ToastNotificacion";
import { verifySession } from "@/src/auth/dal";
import Link from "next/link";

export default async function AdminLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    const { user } = await verifySession()

    return (
        <>
            <header className='bg-purple-950 py-5'>
                <div className='max-w-6xl mx-auto flex flex-row justify-between items-center px-3'>
                    <div className='w-52 lg:w-72'>
                        <Link href={'/admin'}>
                            <Logo />
                        </Link>
                    </div>

                    <AdminMenu user={user}/>
                </div>
            </header>
            <section className='max-w-6xl mx-auto my-10 px-3 min-h-[70vh]'>
                {children}
            </section>
            <ToastNotification />

            <Footer />
        </>
    );
}