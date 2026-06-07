import express from 'express'
import Database from 'better-sqlite3'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())

// 初始化数据库
const db = new Database(join(__dirname, 'portfolio.db'))
db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

// POST /api/contact
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body

  if (!name || name.length < 2 || name.length > 50) {
    return res.status(400).json({ error: '姓名需在 2-50 个字符之间' })
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: '请输入有效的邮箱地址' })
  }
  if (!message || message.length < 10 || message.length > 1000) {
    return res.status(400).json({ error: '消息需在 10-1000 个字符之间' })
  }

  const stmt = db.prepare('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)')
  stmt.run(name, email, message)

  res.json({ success: true })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
