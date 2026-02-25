import { createRequest, createResponse } from 'node-mocks-http'
import Expense from "../../../models/Expense";
import { ExpenseController } from '../../../controllers/Expense.controller';
import { expenses } from '../../mocks/Expenses';

jest.mock('../../../models/Expense', () => ({
    create: jest.fn()
}))

describe('ExpensesController.createExpense', () => {
    it('should create a new expense', async () => {
        const expenseMock = {
            save: jest.fn()
        };

        (Expense.create as jest.Mock).mockResolvedValue(expenseMock)

        const req = createRequest({
            method: 'POST',
            url: '/api/budgets/:budgetId/expenses',
            body: { name: 'Test Expense', amount: 500 },
            budget: { id: 1 }
        })
        const res = createResponse()

        await ExpenseController.createExpense(req, res)

        const data = res._getJSONData()
        expect(res.statusCode).toBe(201);
        expect(data).toEqual({ message: "Gasto creado correctamente" })
        expect(expenseMock.save).toHaveBeenCalled()
        expect(expenseMock.save).toHaveBeenCalledTimes(1)
        expect(Expense.create).toHaveBeenCalledWith(req.body)
    })

    it('should handle expense creation error', async () => {
        const expenseMock = {
            save: jest.fn()
        };

        (Expense.create as jest.Mock).mockRejectedValue(new Error('DB error'))

        const req = createRequest({
            method: 'POST',
            url: '/api/budgets/:budgetId/expenses',
            body: { name: 'Test Expense', amount: 500 },
            budget: { id: 1 }
        })
        const res = createResponse()

        await ExpenseController.createExpense(req, res)

        const data = res._getJSONData()
        expect(res.statusCode).toBe(500);
        expect(data).toMatchObject({
            status: "error"
        })
        expect(expenseMock.save).not.toHaveBeenCalled()
        expect(Expense.create).toHaveBeenCalledWith(req.body)
    })
})

describe('ExpensesController.getExpenseById', () => {
    it('should return expense with ID 1', async () => {
        const req = createRequest({
            method: 'GET',
            url: '/api/budgets/:budgetId/expenses/:expenseId',
            expense: expenses[0]
        })
        const res = createResponse()

        await ExpenseController.getExpenseById(req, res)

        const data = res._getJSONData()
        expect(res.statusCode).toBe(200)
        expect(data.expense).toEqual(expenses[0])
    })
})

describe('ExpensesController.updateExpense', () => {
    it('should update the expense and return a success message', async () => {
        const expenseMock = {
            ...expenses[0],
            update: jest.fn()
        }

        const req = createRequest({
            method: 'PUT',
            url: '/api/budgets/:budgetId/expenses/:expenseId',
            expense: expenseMock,
            body: { name: 'Updated Expense', amount: 100 }
        })

        const res = createResponse()
        await ExpenseController.updateExpense(req, res)

        const data = res._getJSONData()
        expect(res.statusCode).toBe(200);
        expect(data).toEqual({ message: "Gasto actualizado correctamente" })
        expect(expenseMock.update).toHaveBeenCalled()
        expect(expenseMock.update).toHaveBeenCalledTimes(1)
        expect(expenseMock.update).toHaveBeenCalledWith(req.body)
    })
})

describe('ExpensesController.deleteExpense', () => {
    it('should delete the expense and return a success message', async () => {
        const expenseMock = {
            ...expenses[0],
            destroy: jest.fn()
        }

        const req = createRequest({
            method: 'DELETE',
            url: '/api/budgets/:budgetId/expenses/:expenseId',
            expense: expenseMock,
            body: { name: 'Updated Expense', amount: 100 }
        })

        const res = createResponse()
        await ExpenseController.deleteExpense(req, res)

        const data = res._getJSONData()
        expect(res.statusCode).toBe(200);
        expect(data).toEqual({ message: "Gasto eliminado correctamente" })
        expect(expenseMock.destroy).toHaveBeenCalled()
        expect(expenseMock.destroy).toHaveBeenCalledTimes(1)
    })
})