const express = require('express')
const cors = require('cors')
const env = require('./config/env')
const leaveRoutes = require('./routes/leaveRoutes')
const authRoutes = require('./routes/authRoutes')
const AppError = require('./utils/appError')

const app = express()

app.use(
  cors({
    origin: env.clientOrigin,
  }),
)
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api', leaveRoutes)

app.use((req, _res, next) => {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found.`, 404))
})

app.use((error, _req, res, _next) => {
  const statusCode = error.statusCode || 500
  const message = error.isOperational ? error.message : 'Internal server error.'

  if (statusCode >= 500) {
    console.error(error)
  }

  res.status(statusCode).json({ error: message })
})

module.exports = app
