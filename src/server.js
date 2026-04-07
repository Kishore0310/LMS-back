const env = require('./config/env')
const app = require('./app')
const { connectDatabase, mongoose } = require('./config/db')
const { ensureSeedData } = require('./services/leaveService')

async function startServer() {
  try {
    await connectDatabase()
    console.log('Connected to MongoDB.')

    await ensureSeedData()
    console.log('Leave data is ready.')

    app.listen(env.port, () => {
      console.log(`Student leave backend running on http://localhost:${env.port}`)
    })
  } catch (error) {
    console.error('Failed to start backend:', error)
    process.exit(1)
  }
}

async function shutdown() {
  await mongoose.connection.close()
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

startServer()
