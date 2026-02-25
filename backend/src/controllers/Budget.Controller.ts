import type { Request, Response } from "express"
import colors from 'colors'
import Budget from "../models/Budget";
import Expense from "../models/Expense";

export class BudgetController {

    static getAllBudgets = async (req: Request, res: Response) => {
        try {
            const budgets = await Budget.findAll({
                order: [
                    ['createdAt', 'DESC']
                ],
                where: {
                    userId: req.user.id
                }
            })

            return res.status(200).json({ budgets });
        } catch (error) {
            console.log(colors.red.bold("Error al obtener presupuestos"));
            return res.status(500).json({
                status: "error",
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static createBudget = async (req: Request, res: Response) => {
        const data = req.body

        try {
            const budget = await Budget.create(data)

            budget.userId = req.user.id

            await budget.save()

            return res.status(201).json({ message: "Presupuesto creado correctamente" });
        } catch (error) {
            console.log(colors.red.bold("Error al crear presupuesto"));
            return res.status(500).json({
                status: "error",
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static getBudgetById = async (req: Request, res: Response) => {

        try {
            const budget = await Budget.findByPk(req.budget.id, {
                include: [Expense]
            })

            return res.status(200).json({ budget });
        } catch (error) {
            console.log(colors.red.bold("Error al crear presupuesto"));
            return res.status(500).json({
                status: "error",
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static updateBudget = async (req: Request, res: Response) => {
        const data = req.body

        try {
            await req.budget.update(data)

            return res.status(200).json({ message: "Presupuesto actualizado correctamente" });
        } catch (error) {
            console.log(colors.red.bold("Error al editar presupuesto"));
            return res.status(500).json({
                status: "error",
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static deleteBudget = async (req: Request, res: Response) => {
        try {
            await req.budget.destroy()

            return res.status(200).json({ message: "Presupuesto eliminado correctamente" });
        } catch (error) {
            console.log(colors.red.bold("Error al eliminar presupuesto"));
            return res.status(500).json({
                status: "error",
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

}