import { validateToken } from "@/actions/validate-token-action";
import { PinInput, PinInputField } from "@chakra-ui/pin-input";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";
import { ErrorMessage } from "../ui/ErrorMessage";

type TValidateTokenFormProps = {
  setIsValidToken: Dispatch<SetStateAction<boolean>>
  token: string
  setToken: Dispatch<SetStateAction<string>>
}

export const ValidateTokenForm = ({ setIsValidToken, token, setToken }: TValidateTokenFormProps) => {
  const [isComplete, setIsComplete] = useState(false)
  const validateTokenInput = validateToken.bind(null, token)
  const [state, dispatch] = useFormState(validateTokenInput, {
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
      toast.success(state.success)
      setIsValidToken(true)
    }
  }, [state, setIsValidToken])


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