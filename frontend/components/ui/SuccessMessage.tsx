import type { ReactNode } from "react"

export const SuccessMessage = ({children} : {children: ReactNode}) => {
  return (
    <p className="text-sm font-semibold bg-amber-500 text-white my-4 p-3 uppercase rounded-lg">{children}</p>
  )
}
