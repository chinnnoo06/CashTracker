import { createRequest, createResponse } from 'node-mocks-http'
import Budget from "../../../models/Budget";
import { budgets } from "../../mocks/Budget";
import { BudgetController } from '../../../controllers/Budget.Controller';
import Expense from '../../../models/Expense';

jest.mock('../../../models/Budget', () => ({
    findAll: jest.fn(),
    create: jest.fn(),
    findByPk: jest.fn()
}))

describe('BudgetController.getAllBudgets', () => {
    beforeEach(() => {
        (Budget.findAll as jest.Mock).mockReset();
        (Budget.findAll as jest.Mock).mockImplementation((options) => {
            const updatedBudgets = budgets.filter(budget => budget.userId === options.where.userId);
            return Promise.resolve(updatedBudgets)
        })
    })

    it('should retrieve 2 budgets for user with ID 1', async () => {
        const req = createRequest({
            method: 'GET',
            url: '/api/budgets',
            user: { id: 1 }
        })
        const res = createResponse();

        await BudgetController.getAllBudgets(req, res)

        const data = res._getJSONData()
        expect(data.budgets).toHaveLength(2)
        expect(res.statusCode).toBe(200)
        expect(res.status).not.toBe(404)
    })

    it('should retrieve 1 budget for user with ID 2', async () => {
        const req = createRequest({
            method: 'GET',
            url: '/api/budgets',
            user: { id: 2 }
        })
        const res = createResponse();

        await BudgetController.getAllBudgets(req, res)

        const data = res._getJSONData()
        expect(data.budgets).toHaveLength(1)
        expect(res.statusCode).toBe(200)
        expect(res.status).not.toBe(404)
    })

    it('should retrieve 0 budgets for user with ID 10', async () => {
        const req = createRequest({
            method: 'GET',
            url: '/api/budgets',
            user: { id: 10 }
        })
        const res = createResponse();

        await BudgetController.getAllBudgets(req, res)

        const data = res._getJSONData()
        expect(data.budgets).toHaveLength(0)
        expect(res.statusCode).toBe(200)
        expect(res.status).not.toBe(404)
    })

    it('should handle errors then fetching budgets', async () => {
        const req = createRequest({
            method: 'GET',
            url: '/api/budgets',
            user: { id: 10 }
        })
        const res = createResponse();

        (Budget.findAll as jest.Mock).mockRejectedValue(new Error('DB error'))

        await BudgetController.getAllBudgets(req, res)

        const data = res._getJSONData()

        expect(res.statusCode).toBe(500)
        expect(data).toMatchObject({
            status: "error"
        })
    })
})

describe('BudgetController.createBudget', () => {
    it('Should create a new budget and respond with statusCode 201', async () => {
        const budgetMock = {
            save: jest.fn().mockResolvedValue(true)
        };

        (Budget.create as jest.Mock).mockResolvedValue(budgetMock)

        const req = createRequest({
            method: 'POST',
            url: '/api/budgets',
            user: { id: 1 },
            body: { name: 'Presupuesto Prueba', amount: 1000 }
        })

        const res = createResponse();
        await BudgetController.createBudget(req, res)

        const data = res._getJSONData()

        expect(res.statusCode).toBe(201)
        expect(data).toEqual({ message: "Presupuesto creado correctamente" })
        expect(budgetMock.save).toHaveBeenCalled()
        expect(budgetMock.save).toHaveBeenCalledTimes(1)
        expect(Budget.create).toHaveBeenCalledWith(req.body)
    })

    it('Should handle budget creation error', async () => {
        const budgetMock = {
            save: jest.fn()
        };

        (Budget.create as jest.Mock).mockRejectedValue(new Error('DB error'))

        const req = createRequest({
            method: 'POST',
            url: '/api/budgets',
            user: { id: 1 },
            body: { name: 'Presupuesto Prueba', amount: 1000 }
        })
        const res = createResponse();
        await BudgetController.createBudget(req, res)

        const data = res._getJSONData()

        expect(res.statusCode).toBe(500)
        expect(data).toMatchObject({
            status: "error"
        })
        expect(budgetMock.save).not.toHaveBeenCalled()
        expect(Budget.create).toHaveBeenCalledWith(req.body)
    })
})

describe('BudgetController.getBudgetById', () => {
    beforeEach(() => {
        (Budget.findByPk as jest.Mock).mockImplementation((id) => {
            const budget = budgets.filter(budget => budget.id === id)[0]
            return Promise.resolve(budget)
        })
    })

    it('should return a budget with ID 1 and 3 expenses', async () => {
        const req = createRequest({
            method: 'GET',
            url: '/api/budgets/:budgetId',
            budget: { id: 1 }
        })

        const res = createResponse();
        await BudgetController.getBudgetById(req, res)

        const data = res._getJSONData()
        expect(res.statusCode).toBe(200)
        expect(data.budget.expenses).toHaveLength(3)
        expect(Budget.findByPk).toHaveBeenCalled()
        expect(Budget.findByPk).toHaveBeenCalledTimes(1)
        expect(Budget.findByPk).toHaveBeenCalledWith(req.budget.id, {
            include: [Expense]
        })
    })

    it('should return a budget with ID 2 and 2 expenses', async () => {
        const req = createRequest({
            method: 'GET',
            url: '/api/budgets/:budgetId',
            budget: { id: 2 }
        })
        const res = createResponse();
        await BudgetController.getBudgetById(req, res)

        const data = res._getJSONData()
        expect(res.statusCode).toBe(200)
        expect(data.budget.expenses).toHaveLength(2)
    })

    it('should return a budget with ID 3 and 0 expenses', async () => {
        const req = createRequest({
            method: 'GET',
            url: '/api/budgets/:budgetId',
            budget: { id: 3 }
        })
        const res = createResponse();
        await BudgetController.getBudgetById(req, res)

        const data = res._getJSONData()
        expect(res.statusCode).toBe(200)
        expect(data.budget.expenses).toHaveLength(0)
    })
})

describe('BudgetController.updateBudget', () => {
    it('should update the budget and return a success message', async () => {
        const budgetMock = {
            update: jest.fn().mockResolvedValue(true)
        }

        const req = createRequest({
            method: 'PUT',
            url: '/api/budgets/:budgetId',
            budget: budgetMock,
            body: { name: 'Presupuesto Actualizado', amount: 5000 }
        })

        const res = createResponse();
        await BudgetController.updateBudget(req, res)

        const data = res._getJSONData()
        expect(res.statusCode).toBe(200);
        expect(data).toEqual({ message: "Presupuesto actualizado correctamente" })
        expect(budgetMock.update).toHaveBeenCalled()
        expect(budgetMock.update).toHaveBeenCalledTimes(1)
        expect(budgetMock.update).toHaveBeenCalledWith(req.body)
    })
})

describe('BudgetController.deleteBudget', () => {
    it('should update the budget and return a success message', async () => {
        const budgetMock = {
            destroy: jest.fn().mockResolvedValue(true)
        }

        const req = createRequest({
            method: 'DELETE',
            url: '/api/budgets/:budgetId',
            budget: budgetMock
        })

        const res = createResponse();
        await BudgetController.deleteBudget(req, res)

        const data = res._getJSONData()
        expect(res.statusCode).toBe(200);
        expect(data).toEqual({ message: "Presupuesto eliminado correctamente" })
        expect(budgetMock.destroy).toHaveBeenCalled()
        expect(budgetMock.destroy).toHaveBeenCalledTimes(1)
    })
})