import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import router from './routes/index.js'

const app = express()

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use(morgan('dev'))

app.get('/', (_req, res) => {
  res.json({ ok: true, message: 'HireHub API' })
})

app.use('/api/v1', router)

app.use((req, res) => {
  res.status(404).json({ ok: false, message: 'Route not found' })
})

export default app



