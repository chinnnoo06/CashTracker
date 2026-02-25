import { transporter } from "../config/nodemailer"
import User from "../models/User"

type TEmail = {
    email: User['email'],
    name: User['name'],
    token: string
}

export class AuthEmail {
    static sendConfirmationEmail = async (user: TEmail) => {
        await transporter.sendMail({
            from: 'CashTracker <adming@cashtracker.com>',
            to: user.email,
            subject: 'CashTracker - Confirma tu cuenta',
            text: 'CashTracker - Confirma tu cuenta',
            html: `<p>Hola: ${user.name}, has creado tu cuenta en CashTracker, ya casi esta todo listo,
            solo debes confirmar tu cuenta</p>
            
            <p>Visita el siguiente enlace: </p>
            <a href="${process.env.FRONTEND_URL}/auth/confirm-account">Confirmar cuenta</a>
            <p>E Ingresa el código: <b>${user.token}</b></p>
            `
        })
    }

    static sendPasswordResetToken = async (user: TEmail) => {
        await transporter.sendMail({
            from: 'CashTracker <adming@cashtracker.com>',
            to: user.email,
            subject: 'CashTracker - Restablece tu contraseña',
            text: 'Uptask - Restablece tu contraseña',
            html: `<p>Hola: ${user.name}, has solicitado restablecer tu contraseña.</p>
            
            <p>Visita el siguiente enlace: </p>
            <a href="${process.env.FRONTEND_URL}/auth/new-password">Restablecer Contraseña</a>
            <p>E Ingresa el código: <b>${user.token}</b></p>
            `
        })
    }
}