import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3001

// Serve static files from React app in production
app.use(express.static(path.join(__dirname, 'dist')))

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// For development, proxy all requests to Vite dev server
// For production, serve the built React app
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    const indexPath = path.join(__dirname, 'dist', 'index.html')
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath)
    } else {
      res.status(404).json({ error: 'Not found' })
    }
  })
} else {
  // In development, this server only handles API requests
  // Vite handles the React app on port 5173
  app.use('/api', (req, res) => {
    res.json({ message: 'API endpoint not implemented yet' })
  })
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})