import { Hono } from 'hono'
import { users } from './users/router'
import { jwt } from 'hono/jwt'
import { auth } from './auth/router'
import { usersProvider } from './users/middleware'
import { authProvider } from './auth/middleware'
import { logger } from 'hono/logger'

const app = new Hono()

app.use(logger())
app.use("/api/*", usersProvider)
app.use("/api/*", authProvider)
app.use(
  '/api/auth/*',
  jwt({
    secret: 'it-is-very-secret',
  })
)

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.route("", users)
app.route('', auth)

export default app
