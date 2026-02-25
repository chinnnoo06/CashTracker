"use client"

import { Fragment, useState } from 'react'
import { Dialog, Popover, PopoverButton, PopoverPanel, Transition } from '@headlessui/react'
import { Bars3Icon, UserCircleIcon, DocumentTextIcon, ArrowRightOnRectangleIcon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { TUser } from '@/src/schemas'
import { logout } from '@/actions/logout-user-action'

export const AdminMenu = ({ user }: { user: TUser }) => {
    const [isOpen, setIsOpen] = useState(false)

    const menuItems = [
        {
            label: 'Mi Perfil',
            href: '/admin/profile/settings',
            icon: UserCircleIcon,
            description: 'Administra tu información personal'
        },
        {
            label: 'Mis Presupuestos',
            href: '/admin',
            icon: DocumentTextIcon,
            description: 'Revisa y gestiona tus presupuestos'
        }
    ]

    const handleLogout = async () => {
        setIsOpen(false)
        await logout()
    }

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="group inline-flex sm:hidden items-center gap-x-2 px-2 sm:px-3 py-2 text-sm font-semibold rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-gray-900"
            >
                <Bars3Icon className='w-5 h-5 transition-transform group-hover:scale-110' />
                <span className="hidden sm:inline">Menú</span>
            </button>

            {/* Modal para móvil */}
            <Transition show={isOpen} as={Fragment}>
                <Dialog onClose={() => setIsOpen(false)} className="relative z-50 sm:hidden">
                    {/* Fondo oscuro */}
                    <Transition.Child
                        as={Fragment}
                        enter="transition-opacity ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="transition-opacity ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
                    </Transition.Child>

                    {/* Panel del modal */}
                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4">
                            <Transition.Child
                                as={Fragment}
                                enter="transition ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="transition ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-sm transform overflow-hidden rounded-2xl bg-white shadow-2xl">
                                    {/* Header del modal */}
                                    <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5">
                                        {/* Contenido del menú desktop (mismo que tenías) */}
                                        <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 border-b border-gray-200">
                                            <div className="flex items-center gap-3">
                                                <div className="flex-shrink-0">
                                                    <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-semibold text-lg">
                                                        {user.name.charAt(0).toUpperCase()}
                                                    </div>
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-semibold text-gray-900 truncate">
                                                        {user.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500 truncate">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-2">
                                            {menuItems.map((item) => (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    onClick={() => close()}
                                                    className="group flex items-center gap-3 rounded-lg p-3 transition-all hover:bg-gray-50"
                                                >
                                                    <item.icon className="w-5 h-5 text-gray-400 group-hover:text-amber-600 transition-colors" />
                                                    <div className="flex-1">
                                                        <p className="text-sm font-medium text-gray-900 group-hover:text-amber-600 transition-colors">
                                                            {item.label}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                </Link>
                                            ))}

                                            <div className="my-2 border-t border-gray-200" />

                                            <button
                                                type='button'
                                                onClick={async () => {
                                                    close()
                                                    await logout()
                                                }}
                                                className="group flex w-full items-center gap-3 rounded-lg p-3 transition-all hover:bg-red-50"
                                            >
                                                <ArrowRightOnRectangleIcon className="w-5 h-5 text-gray-400 group-hover:text-red-600 transition-colors" />
                                                <div className="flex-1 text-left">
                                                    <p className="text-sm font-medium text-gray-900 group-hover:text-red-600 transition-colors">
                                                        Cerrar Sesión
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        Terminar tu sesión actual
                                                    </p>
                                                </div>
                                            </button>
                                        </div>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            {/* Menú flotante para desktop */}
            <Popover className="relative hidden sm:block">
                <PopoverButton className="group inline-flex items-center gap-x-2 px-3 py-2 text-sm font-semibold rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-gray-900">
                    <Bars3Icon className='w-5 h-5 transition-transform group-hover:scale-110' />
                    <span>Menú</span>
                </PopoverButton>

                <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="opacity-0 translate-y-1"
                    enterTo="opacity-100 translate-y-0"
                    leave="transition ease-in duration-150"
                    leaveFrom="opacity-100 translate-y-0"
                    leaveTo="opacity-0 translate-y-1"
                >
                    <PopoverPanel className="absolute right-0 z-10 mt-3 w-screen max-w-sm">
                        {({ close }) => (
                            <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5">
                                {/* Contenido del menú desktop (mismo que tenías) */}
                                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 border-b border-gray-200">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-semibold text-lg">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-gray-900 truncate">
                                                {user.name}
                                            </p>
                                            <p className="text-xs text-gray-500 truncate">
                                                {user.email}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-2">
                                    {menuItems.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => close()}
                                            className="group flex items-center gap-3 rounded-lg p-3 transition-all hover:bg-gray-50"
                                        >
                                            <item.icon className="w-5 h-5 text-gray-400 group-hover:text-amber-600 transition-colors" />
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-900 group-hover:text-amber-600 transition-colors">
                                                    {item.label}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </Link>
                                    ))}

                                    <div className="my-2 border-t border-gray-200" />

                                    <button
                                        type='button'
                                        onClick={async () => {
                                            close()
                                            await logout()
                                        }}
                                        className="group flex w-full items-center gap-3 rounded-lg p-3 transition-all hover:bg-red-50"
                                    >
                                        <ArrowRightOnRectangleIcon className="w-5 h-5 text-gray-400 group-hover:text-red-600 transition-colors" />
                                        <div className="flex-1 text-left">
                                            <p className="text-sm font-medium text-gray-900 group-hover:text-red-600 transition-colors">
                                                Cerrar Sesión
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Terminar tu sesión actual
                                            </p>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        )}
                    </PopoverPanel>
                </Transition>
            </Popover>
        </>
    )
}