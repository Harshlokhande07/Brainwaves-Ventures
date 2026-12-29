import 'dotenv/config'
import cors from 'cors'
import express, { type NextFunction, type Request, type Response } from 'express'
import { rateLimit } from 'express-rate-limit'
import { z } from 'zod'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const app = express()
const port = Number(process.env.PORT ?? 4000)
const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:5173'

app.use(express.json({ limit: '16kb' }))
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === frontendUrl) {
        callback(null, true)
        return
      }
      callback(null, false)
    },
    methods: ['GET', 'POST'],
  }),
)

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many requests. Please try again later.' },
})

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email().max(254),
  division: z.string().trim().min(1).max(100),
  message: z.string().trim().min(1).max(5000),
})

type ContactMessage = z.infer<typeof contactSchema>

app.post('/api/contact', contactLimiter, async (request, response) => {
  const result = contactSchema.safeParse(request.body)
  if (!result.success) {
    response.status(400).json({
      message: 'Please check your name, email, division and message.',
      errors: z.flattenError(result.error).fieldErrors,
    })
    return
  }

  const entry: ContactMessage & { id: string; createdAt: string } = {
    ...result.data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }

  const currentDir = path.dirname(fileURLToPath(import.meta.url))
  const dataDir = path.resolve(currentDir, '..', 'data')
  const messageFile = path.join(dataDir, 'messages.json')

  try {
    await mkdir(dataDir, { recursive: true })
    let messages: unknown[] = []
    try {
      const existing = await readFile(messageFile, 'utf8')
      const parsed = JSON.parse(existing.replace(/^\uFEFF/, ''))
      if (Array.isArray(parsed)) messages = parsed
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
    }
    messages.push(entry)
    await writeFile(messageFile, JSON.stringify(messages, null, 2), 'utf8')
    response.status(201).json({ message: 'Your message was sent successfully.' })
  } catch {
    response.status(500).json({ message: 'Unable to save your message.' })
  }
})

app.use((error: unknown, _request: Request, response: Response, _next: NextFunction) => {
  if (error instanceof SyntaxError) {
    response.status(400).json({ message: 'Invalid JSON request body.' })
    return
  }
  console.error(error)
  response.status(500).json({ message: 'An unexpected server error occurred.' })
})

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`)
})
