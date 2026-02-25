"use client"
import { useEffect, useState } from 'react'
import { useFormState } from 'react-dom'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { PinInput, PinInputField } from '@chakra-ui/pin-input'
import { confirmAccount } from '@/actions/confirm-account-actions'
import { ErrorMessage } from '../ui/ErrorMessage'

export const ConfirmAccountForm = () => {

    const router = useRouter()
    const [isComplete, setIsComplete] = useState(false)
    const [token, setToken] = useState("")
    const confirmAccountWithToken = confirmAccount.bind(null, token)
    const [state, dispatch] = useFormState(confirmAccountWithToken, {
        errors: [],
        success: ''
    })

    useEffect(() => {
        if (isComplete) {
            dispatch()
        }
    }, [isComplete, dispatch])

    useEffect(() => {
        if (state.success) {
            toast.success(state.success, {
                onClose: () => {
                    router.push('/auth/login')
                },
                onClick: () => {
                    router.push('/auth/login')
                },
            })
        }
    }, [state])

    const handleChange = (token: string) => {
        setIsComplete(false)
        setToken(token)
    }

    const handleComplete = () => {
        setIsComplete(true)
    }

    return (
        <div className="flex flex-col my-10 gap-5">
            {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}

            <div className="flex justify-center gap-5 ">
                <PinInput
                    value={token}
                    onChange={handleChange}
                    onComplete={handleComplete}
                >
                    <PinInputField className="h-10 w-10 text-sm lg:text-base placeholder-white border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950" />
                    <PinInputField className="h-10 w-10 text-sm lg:text-base placeholder-white border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950" />
                    <PinInputField className="h-10 w-10 text-sm lg:text-base placeholder-white border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950" />
                    <PinInputField className="h-10 w-10 text-sm lg:text-base placeholder-white border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950" />
                    <PinInputField className="h-10 w-10 text-sm lg:text-base placeholder-white border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950" />
                    <PinInputField className="h-10 w-10 text-sm lg:text-base placeholder-white border border-gray-300 p-3 rounded-lg hover:border-purple-800 focus:outline-none focus:ring-1 focus:ring-purple-950" />
                </PinInput>
            </div>
        </div>
    )
}
