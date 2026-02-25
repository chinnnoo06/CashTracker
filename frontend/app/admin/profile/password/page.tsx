import { ChangePasswordForm } from '@/components/profile/ChangePasswordForm'
import React from 'react'

export default function ChangePasswordPage() {
  return (
    <>
      <h1 className="font-black text-4xl text-purple-950 mb-2">Cambiar Password</h1>
      <p className="text-xl font-bold">Aquí puedes cambiar tu {''}
        <span className="text-amber-500">password</span>
      </p>
      <ChangePasswordForm/>
    </>
  )
}
