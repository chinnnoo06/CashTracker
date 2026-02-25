import { Router } from "express";
import { BudgetController } from "../controllers/Budget.Controller";
import { handleInputErrors } from "../middleware/validation";
import { hasAccess, validateBudgetExists, validateBudgetId, validateBudgetInput } from "../middleware/budget";
import { ExpenseController } from "../controllers/Expense.controller";
import { belongsToBudget, validateExpenseExist, validateExpenseId, validateExpenseInput } from "../middleware/expense";
import { authenticate } from "../middleware/auth";

const router = Router()

router.use(authenticate)

router.get("/", BudgetController.getAllBudgets);

router.post("/",
    validateBudgetInput,
    handleInputErrors,
    BudgetController.createBudget
);

router.param('budgetId', validateBudgetId)
router.param('budgetId', validateBudgetExists)
router.param('budgetId', hasAccess)

router.get("/:budgetId",
    BudgetController.getBudgetById
);

router.put("/:budgetId",
    validateBudgetInput,
    handleInputErrors,
    BudgetController.updateBudget
);

router.delete("/:budgetId",
    BudgetController.deleteBudget
);


/* Rouets for expenses */
router.param('expenseId', validateExpenseId)
router.param('expenseId', validateExpenseExist)
router.param('expenseId', belongsToBudget)

router.post("/:budgetId/expenses",
    validateExpenseInput,
    handleInputErrors,
    ExpenseController.createExpense
);

router.get("/:budgetId/expenses/:expenseId",
    ExpenseController.getExpenseById
);

router.put("/:budgetId/expenses/:expenseId",
    validateExpenseInput,
    handleInputErrors,
    ExpenseController.updateExpense
);

router.delete("/:budgetId/expenses/:expenseId",
    ExpenseController.deleteExpense
);

export default router