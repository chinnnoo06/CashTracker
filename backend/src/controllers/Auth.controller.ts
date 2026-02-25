import type { Request, Response } from "express"
import colors from 'colors'
import User from "../models/User"
import { checkPassword, hashPassword } from "../utils/auth"
import { generateToken } from "../utils/token"
import { AuthEmail } from "../emails/AuthEmail"
import { generateJWT } from "../utils/jwt"

export class AuthController {

    static createAccount = async (req: Request, res: Response) => {
        const { password, email } = req.body

        try {
            const userExist = await User.findOne({ where: { email } })

            if (userExist) {
                const error = new Error('El usuario ya esta registrado')
                return res.status(409).json({ error: error.message })
            }

            const user = await User.create(req.body)

            user.password = await hashPassword(password)
            const token = generateToken()
            user.token = token

            if (process.env.NODE_ENV !== 'production') {
                globalThis.cashTrackerConfirmationToken = token
            }

            AuthEmail.sendConfirmationEmail({
                email: user.email,
                name: user.name,
                token: user.token
            })

            await user.save()

            return res.status(201).json({ message: "Cuenta creada correctamente, revise su correo para verificarla" });
        } catch (error) {
            console.log(colors.red.bold("Error al crear cuenta"));
            return res.status(500).json({
                status: "error",
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static confirmAccount = async (req: Request, res: Response) => {
        const { token } = req.body

        try {
            const user = await User.findOne({ where: { token } })

            if (!user) {
                const error = new Error('Token no válido')
                return res.status(401).json({ error: error.message })
            }

            user.confirmed = true
            user.token = null

            await user.save()

            return res.status(200).json({ message: "Cuenta verificada con éxito" });
        } catch (error) {
            console.log(colors.red.bold("Error al crear cuenta"));
            return res.status(500).json({
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static login = async (req: Request, res: Response) => {
        try {
            const { email, password } = req.body

            const user = await User.findOne({ where: { email } })

            if (!user) {
                const error = new Error('Usuario no encontrado')
                return res.status(404).json({ error: error.message })
            }

            if (!user.confirmed) {
                const error = new Error('La cuenta no ha sido confirmada')
                return res.status(403).json({ error: error.message })
            }

            const isPasswordCorrect = await checkPassword(password, user.password)

            if (!isPasswordCorrect) {
                const error = new Error('Contraseña incorrecta')
                return res.status(401).json({ error: error.message })
            }

            const token = generateJWT({ id: user.id })

            return res.status(200).json({ token });
        } catch (error) {
            console.log(colors.red.bold("Error al iniciar sesión"));
            return res.status(500).json({
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static forgotPassword = async (req: Request, res: Response) => {
        try {
            const { email } = req.body

            const user = await User.findOne({ where: { email } })

            if (!user) {
                const error = new Error('Usuario no encontrado')
                return res.status(404).json({ error: error.message })
            }

            if (!user.confirmed) {
                const error = new Error('Tienes que confirmar tu cuenta primero')
                return res.status(4043).json({ error: error.message })
            }

            user.token = generateToken()

            await user.save()

            AuthEmail.sendPasswordResetToken({
                email: user.email,
                name: user.name,
                token: user.token
            })

            return res.status(200).json({ message: "Revisa tu email para instrucciones" });
        } catch (error) {
            console.log(colors.red.bold("Error enviar token para restablecer contraseña"));
            return res.status(500).json({
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static validateToken = async (req: Request, res: Response) => {
        try {
            const { token } = req.body

            const tokenExist = await User.findOne({ where: { token } })

            if (!tokenExist) {
                const error = new Error('Token invalido o expirado')
                return res.status(404).json({ error: error.message })
            }

            return res.status(200).json({ message: "Token validado con éxito, define tu nueva contraseña" });
        } catch (error) {
            console.log(colors.red.bold("Error al validar token para restablecer contraseña"));
            return res.status(500).json({
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static updatePasswordWithToken = async (req: Request, res: Response) => {
        try {
            const { token } = req.params
            const { password } = req.body

            const user = await User.findOne({ where: { token } })

            if (!user) {
                const error = new Error('Token invalido o expirado')
                return res.status(404).json({ error: error.message })
            }

            user.password = await hashPassword(password)
            user.token = null

            await user.save()

            return res.status(200).json({ message: "Contraseña restablecida correctamente" });
        } catch (error) {
            console.log(colors.red.bold("Error al validar token para restablecer contraseña"));
            return res.status(500).json({
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static user = async (req: Request, res: Response) => {
        return res.status(200).json({ user: req.user });
    }

    static updateProfile = async (req: Request, res: Response) => {
        const { name, email } = req.body

        const existingUser = await User.findOne({ where: { email } })

        if (existingUser && existingUser.id !== req.user.id) {
            const error = new Error('Ese correo ya está registrado por otro usuario')
            return res.status(409).json({ error: error.message })
        }

        await User.update({ email, name }, {
            where: { id: req.user.id }
        })

        return res.status(200).json({ message: "Perfil actualizado correctamente" });
    }

    static updateCurrentUserPassword = async (req: Request, res: Response) => {
        try {
            const { current_password, password } = req.body

            const user = await User.findByPk(req.user.id)

            const isPasswordCorrect = await checkPassword(current_password, user.password)

            if (!isPasswordCorrect) {
                const error = new Error('Contraseña incorrecta')
                return res.status(401).json({ error: error.message })
            }

            user.password = await hashPassword(password)

            await user.save()

            return res.status(200).json({ message: "Contraseña actualizada correctamente" });
        } catch (error) {
            console.log(colors.red.bold("Error al actualizar contraseña"), error);
            return res.status(500).json({
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    static checkPassword = async (req: Request, res: Response) => {
        try {
            const { password } = req.body

            const user = await User.findByPk(req.user.id)

            const isPasswordCorrect = await checkPassword(password, user.password)

            if (!isPasswordCorrect) {
                const error = new Error('Contraseña incorrecta')
                return res.status(401).json({ error: error.message })
            }

            return res.status(200).json({ message: "Contraseña Correcta" });
        } catch (error) {
            console.log(colors.red.bold("Error al verificar contraseña"), error);
            return res.status(500).json({
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }
}