import type { NextFunction, Request, Response } from "express"
import { body, param, validationResult } from "express-validator"
import Expense from "../models/Expense"

declare global {
    namespace Express {
        interface Request {
            expense?: Expense
        }
    }
}

export const validateExpenseId = async (req: Request, res: Response, next: NextFunction) => {
    await param('expenseId').isInt().withMessage('ID no valido').custom(value => value > 0).withMessage('ID no valido').run(req)

    let errors = validationResult(req)

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }

    next()
}

export const validateExpenseExist = async (req: Request, res: Response, next: NextFunction) => {
    const { expenseId } = req.params
    try {
        const expense = await Expense.findByPk(+expenseId)

        if (!expense) {
            const error = new Error('No existe el gasto')
            return res.status(404).json({ error: error.message })
        }

        req.expense = expense

        next()
    } catch (error) {
        return res.status(500).json({ error: "Hubo un error" })
    }
}

export const validateExpenseInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('name').notEmpty().withMessage('El nombre es obligatorio').run(req)
    await body('amount')
        .isNumeric().withMessage('Valor no valido')
        .notEmpty().withMessage('La cantidad es obligatoria')
        .custom(value => value > 0).withMessage('Cantidad no valida').run(req)

    next()
}

export const belongsToBudget = async (req: Request, res: Response, next: NextFunction) => {
    if(req.budget.id !== req.expense.budgetId) {
        const error = new Error('Acción no válida')
        return res.status(403).json({error: error.message})
    }
    next()
}