import { Router } from "express";
import { BudgetController } from "../controllers/Budget.Controller";
import { handleInputErrors } from "../middleware/validation";
import { body, param } from "express-validator";
import { AuthController } from "../controllers/Auth.controller";
import { limiter } from "../config/limiter";
import { authenticate } from "../middleware/auth";

const router = Router()

router.use(limiter)

router.get("/", BudgetController.getAllBudgets);

router.post('/create-account',
    body('name').notEmpty().withMessage('El nombre es obligatorio'),
    body('password').isLength({ min: 8 }).withMessage('Mínimo 8 caracteres'),
    body('email').isEmail().toLowerCase().withMessage('Email invalido'),
    handleInputErrors,
    AuthController.createAccount
)

router.post('/confirm-account',
    body('token').isLength({ min: 6, max: 6 }).withMessage('Token no válido'),
    handleInputErrors,
    AuthController.confirmAccount
)

router.post('/login',
    body('email').isEmail().toLowerCase().withMessage('Email invalido'),
    body('password').notEmpty().withMessage('El password es obligatorio'),
    handleInputErrors,
    AuthController.login
)

router.post('/forgot-password',
    body('email').isEmail().toLowerCase().withMessage('Email invalido'),
    handleInputErrors,
    AuthController.forgotPassword
)

router.post('/validate-token',
    body('token').notEmpty().withMessage('El token es obligatorio').isLength({ min: 6, max: 6 }).withMessage('Token no válido'),
    handleInputErrors,
    AuthController.validateToken
)

router.post('/update-password/:token',
    param('token').isNumeric().withMessage('Token invalido').isLength({ min: 6, max: 6 }).withMessage('Token no válido'),
    body('password').isLength({ min: 8 }).withMessage('Mínimo 8 caracteres'),
    handleInputErrors,
    AuthController.updatePasswordWithToken
)

router.get('/user',
    authenticate,
    AuthController.user
)

router.put('/user',
    authenticate,
    body('name').notEmpty().withMessage('El nombre es obligatorio'),
    body('email').isEmail().toLowerCase().withMessage('Email invalido'),
    handleInputErrors,
    AuthController.updateProfile
)

router.post('/update-password',
    authenticate,
    body('current_password').notEmpty().withMessage('La contraseña actual no puede ir vacio'),
    body('password').isLength({ min: 8 }).withMessage('Mínimo 8 caracteres'),
    handleInputErrors,
    AuthController.updateCurrentUserPassword
)

router.post('/check-password',
    authenticate,
    body('password').notEmpty().withMessage('La contraseña no puede ir vacia'),
    handleInputErrors,
    AuthController.checkPassword
)


export default router