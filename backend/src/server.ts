import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import morgan from 'morgan'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

import { authRouter } from './routes/auth'
import { orderRouter } from './routes/orders'
import { tableRouter } from './routes/tables'
import { menuRouter } from './routes/menu'
import { inventoryRouter } from './routes/inventory'
import { reportRouter } from './routes/reports'
import { loyaltyRouter } from './routes/loyalty'
import { notificationRouter } from './routes/notifications'

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true,
  },
})

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}))
app.use(compression())
app.use(morgan('dev'))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/auth', authRouter)
app.use('/api/orders', orderRouter)
app.use('/api/tables', tableRouter)
app.use('/api/menu', menuRouter)
app.use('/api/inventory', inventoryRouter)
app.use('/api/reports', reportRouter)
app.use('/api/loyalty', loyaltyRouter)
app.use('/api/notifications', notificationRouter)

// Serve frontend static build (single-process deployment for demo)
const frontendDist = path.join(__dirname, '../../frontend/dist')
app.use(express.static(frontendDist))
app.get(/^(?!\/api|\/health|\/socket\.io).*/, (req, res) => {
  res.sendFile(path.join(frontendDist, 'index.html'))
})

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)

  socket.on('join-branch', (branchId: string) => {
    socket.join(`branch:${branchId}`)
    console.log(`Socket ${socket.id} joined branch ${branchId}`)
  })

  socket.on('join-table', (tableId: string) => {
    socket.join(`table:${tableId}`)
    console.log(`Socket ${socket.id} joined table ${tableId}`)
  })

  socket.on('order:new', (order) => {
    socket.to(`branch:${order.branchId}`).emit('order:new', order)
  })

  socket.on('order:update', (order) => {
    socket.to(`branch:${order.branchId}`).emit('order:update', order)
  })

  socket.on('table:update', (table) => {
    socket.to(`branch:${table.branchId}`).emit('table:update', table)
  })

  socket.on('inventory:alert', (alert) => {
    socket.to(`branch:${alert.branchId}`).emit('inventory:alert', alert)
  })

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})

// Make io accessible to routes
app.set('io', io)

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: err.message || 'Something went wrong',
    },
  })
})

const PORT = process.env.PORT || 5000

httpServer.listen(PORT, () => {
  console.log(`🚀 FoodFlow server running on port ${PORT}`)
  console.log(`📡 Socket.IO ready for real-time connections`)
})

export { io }
