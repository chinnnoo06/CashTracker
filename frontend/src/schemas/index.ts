import z from "zod";

export const RegisterSchema = z.object({
        email: z.string()
                .min(1, { message: 'El Email es obligatorio' })
                .email({ message: 'Email no válido' }),
        name: z.string()
                .min(1, { message: 'Tu nombre no puede ir vacio' }),
        password: z.string()
                .min(8, { message: 'La contraseña es muy corta, mínimo 8 caracteres' }),
        password_confirmation: z.string(),
}).refine((data) => data.password === data.password_confirmation, {
        message: 'Las contraseñas no son iguales',
        path: ['password_confirmation']
})

export const LoginSchema = z.object({
        email: z.string()
                .min(1, { message: 'El Email es Obligatorio' })
                .email({ message: 'Email no válido' }),
        password: z.string()
                .min(1, { message: 'La contraseña no puede ir vacia' })
})

export const TokenSchema = z.string({ message: 'Token no válido' })
        .length(6, { message: 'Token no válido' })

export const ForgotPasswordSchema = z.object({
        email: z.string()
                .min(1, { message: 'El Email es Obligatorio' })
                .email({ message: 'Email no válido' }),
})

export const ResetPasswordSchema = z.object({
        password: z.string()
                .min(8, { message: 'La contraseña debe ser de al menos 8 caracteres' }),
        password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
        message: "Las contraseñas no son iguales",
        path: ["password_confirmation"]
});

export const SuccessSchema = z.object({
        message: z.string()
})

export const ErrorResponseSchema = z.object({
        error: z.string()
})

export const profileSchema = z.object({
        email: z.string()
                .min(1, { message: 'El Email es obligatorio' })
                .email({ message: 'Email no válido' }),
        name: z.string()
                .min(1, { message: 'Tu nombre no puede ir vacio' })
})

export const UserSchema = z.object({
        id: z.number(),
        name: z.string(),
        email: z.string().email()
})

export const PasswordValidationSchema = z.string().min(1, { message: 'Password no válido' })


export const UpdatePasswordSchema = z.object({
        current_password: z.string().min(1, { message: 'El Password no puede ir vacio' }),
        password: z.string()
                .min(8, { message: 'El Nuevo Password debe ser de al menos 8 caracteres' }),
        password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
        message: "Los Passwords no son iguales",
        path: ["password_confirmation"]
});

export const DraftExpenseSchema = z.object({
        name: z.string().min(1, { message: 'El nombre del gasto es obligatorio' }),
        amount: z.coerce.number().min(1, { message: 'Cantidad no válida' })
})

export const DraftBudgetSchema = z.object({
        name: z.string()
                .min(1, { message: 'El Nombre del presupuesto es obligatorio' }),
        amount: z.coerce.
                number({ message: 'Cantidad no válida' })
                .min(1, { message: 'Cantidad no válida' }),
})


export const ExpenseAPIResponseSchema = z.object({
        id: z.number(),
        name: z.string(),
        amount: z.string(),
        createdAt: z.string(),
        updatedAt: z.string(),
        budgetId: z.number()
})

export const BudgetAPIResponseSchema = z.object({
        id: z.number(),
        name: z.string(),
        amount: z.string(),
        userId: z.number(),
        createdAt: z.string(),
        updatedAt: z.string(),
        expenses: z.array(ExpenseAPIResponseSchema)
})

export const BudgetsAPIResponseSchema = z.array(BudgetAPIResponseSchema.omit({ expenses: true }))

export type TUser = z.infer<typeof UserSchema>

export type TBudget = z.infer<typeof BudgetAPIResponseSchema>

export type TExpense = z.infer<typeof ExpenseAPIResponseSchema>

export type TDraftExpense = z.infer<typeof DraftExpenseSchema>