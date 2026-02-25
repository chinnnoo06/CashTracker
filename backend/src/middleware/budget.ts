import type { NextFunction, Request, Response } from "express"
import Budget from "../models/Budget"
import { body, param, validationResult } from "express-validator"

declare global {
    namespace Express {
        interface Request {
            budget?: Budget
        }
    }
}

export const validateBudgetId = async (req: Request, res: Response, next: NextFunction) => {
    await param('budgetId').isInt().withMessage('ID no valido').custom(value => value > 0).withMessage('ID no valido').run(req)

    let errors = validationResult(req)

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }

    next()
}

export const validateBudgetExists = async (req: Request, res: Response, next: NextFunction) => {
    const { budgetId } = req.params
    try {
        const budget = await Budget.findByPk(+budgetId)

        if (!budget) {
            const error = new Error('No existe el presupuesto')
            return res.status(404).json({ error: error.message })
        }

        req.budget = budget

        next()
    } catch (error) {
        return res.status(500).json({ error: "Hubo un error" })
    }
}

export const validateBudgetInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('name').notEmpty().withMessage('El nombre es obligatorio').run(req)
    await body('amount')
        .isNumeric().withMessage('Valor no valido')
        .notEmpty().withMessage('La cantidad es obligatoria')
        .custom(value => value > 0).withMessage('Cantidad no valida').run(req)

    next()
}


export const hasAccess = (req: Request, res: Response, next: NextFunction) => {
    if (req.user.id !== req.budget.userId) {
        const error = new Error('Acción invalida')
        return res.status(401).json({ error: error.message })
    }

    next()
}