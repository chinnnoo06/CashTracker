import { createRequest, createResponse } from 'node-mocks-http'
import Expense from "../../../models/Expense"
import { validateExpenseExist } from '../../../middleware/expense'
import { expenses } from '../../mocks/Expenses'
import { hasAccess } from '../../../middleware/budget'

jest.mock('../../../models/Expense', () => ({
    findByPk: jest.fn()
}))

describe('Expense Middleware - validateExpenseExist', () => {
    it('should handle non-existent expense', async () => {
        (Expense.findByPk as jest.Mock).mockResolvedValue(null)

        const req = createRequest({
            params: {
                expenseId: 10
            }
        })
        const res = createResponse()
        const next = jest.fn()

        await validateExpenseExist(req, res, next)
        const data = res._getJSONData()
        expect(res.statusCode).toBe(404)
        expect(data).toEqual({ error: 'No existe el gasto' })
        expect(next).not.toHaveBeenCalled()
    })

    it('should handle internal server error', async () => {
        (Expense.findByPk as jest.Mock).mockRejectedValue(new Error('DB Error'))

        const req = createRequest({
            params: {
                expenseId: 1
            }
        })
        const res = createResponse()
        const next = jest.fn()

        await validateExpenseExist(req, res, next)
        const data = res._getJSONData()
        expect(res.statusCode).toBe(500)
        expect(data).toEqual({ error: 'Hubo un error' })
        expect(next).not.toHaveBeenCalled()
    })

    it('should proceed to next middleware if expense exists', async () => {
        (Expense.findByPk as jest.Mock).mockResolvedValue(expenses[0])

        const req = createRequest({
            params: {
                expenseId: 1
            }
        })
        const res = createResponse()
        const next = jest.fn()

        await validateExpenseExist(req, res, next)
        expect(next).toHaveBeenCalled()
        expect(req.expense).toEqual(expenses[0])
    })
})