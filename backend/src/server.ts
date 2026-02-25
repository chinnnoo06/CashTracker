
import morgan from 'morgan'
import colors from 'colors'
import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import { corsOptions } from './config/cors';
import db from './config/db';

import budgetRouter from './routes/Budget.routes'
import authRouter from './routes/Auth.routes'

export const connectDB = async () => {
    try {
        await db.authenticate()
        db.sync()
       //console.log(colors.magenta.bold("Conexión exitosa a la BD"))
    } catch (error) {
        //console.log(colors.red.bold("Hubo un error al conectar a la BD"))
    }
}

const server = express();

connectDB()

server.use(express.json())
server.use(cors(corsOptions))

server.use(morgan('dev'))

server.use('/api/budget', budgetRouter)
server.use('/api/auth', authRouter)

export default server