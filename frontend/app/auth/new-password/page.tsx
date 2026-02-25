import { PasswordResetHandle } from '@/components/auth/PasswordResetHandle'
import React from 'react'

export default function NewPasswordPage() {
  return (
    <>
      <h1 className="font-extrabold text-5xl lg:text-6xl text-purple-950">Reestablecer Password</h1>
      <p className="text-2xl lg:text-3xl font-bold">Ingresa el código que recibiste
        <span className="text-amber-500"> por email</span>
      </p>

      <PasswordResetHandle />
    </>
  )
}
