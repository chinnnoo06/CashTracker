import type { Request, Response } from "express"
import colors from 'colors'
import Expense from "../models/Expense";

export class ExpenseController {

    static createExpense = async (req: Request, res: Response) => {
        const data = req.body

        try {
            const expense = await Expense.create(data)
            expense.budgetId = req.budget.id

            await expense.save()

            return res.status(201).json({ message: "Gasto creado correctamente" });
        } catch (error) {
            console.log(colors.red.bold("Error al crear gasto"));
            return res.status(500).json({
                status: "error",
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static getExpenseById = async (req: Request, res: Response) => {
        return res.status(200).json({ expense: req.expense })
    }

    static updateExpense = async (req: Request, res: Response) => {
        const data = req.body

        try {
            await req.expense.update(data)

            return res.status(200).json({ message: "Gasto actualizado correctamente" });
        } catch (error) {
            console.log(colors.red.bold("Error al editar gasto"));
            return res.status(500).json({
                status: "error",
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static deleteExpense = async (req: Request, res: Response) => {
        try {
            await req.expense.destroy()

            return res.status(200).json({ message: "Gasto eliminado correctamente" });
        } catch (error) {
            console.log(colors.red.bold("Error al eliminar gasto"));
            return res.status(500).json({
                status: "error",
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

}