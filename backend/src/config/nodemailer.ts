import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

type TTransportConfig = {
    host: string
    port: number
    auth: {
        user: string
        pass: string
    }
}

const config = () : TTransportConfig => {
    return {
        host: process.env.SMTP_HOST,
        port: +process.env.SMTP_PORT,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    }
}

export const transporter =  nodemailer.createTransport(config())