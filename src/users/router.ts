import { Hono } from 'hono';
import type { IUser } from './type';
import type { TAppEnv } from '../type';

export const users = new Hono<TAppEnv>().basePath('/api/users')


users.get("/", (c) => {
    const q = c.req.query()
    if (q.name) {
        const user = c.get('usersService').getOne({ name: q.name })
        return c.json(user)
    }

    const users = c.get('usersService').get()
    return c.json(users)
})

users.get("/:name", (c) => {
    const name = c.req.param('name')
    const user = c.get('usersService').getOne({ name })
    if (!user) {
        return c.json({ message: "User not found" }, 404)
    }
    return c.json(user)
})

users.post("/", async (c) => {
    const body = await c.req.json<IUser>()
    const newUser = c.get('usersService').createOne(body)
    return c.json(newUser, 201)
})

users.put("/:name", async (c) => {
    const name = c.req.param('name')
    const body = await c.req.json<IUser>()
    const updatedUser = c.get('usersService').updateOne({ name }, body)
    if (!updatedUser) {
        return c.json({ message: "User not found" }, 404)
    }
    return c.json(updatedUser)
})

users.delete("/:name", (c) => {
    const name = c.req.param('name')
    const deletedUser = c.get('usersService').deleteOne({ name })
    if (!deletedUser) {
        return c.json({ message: "User not found" }, 404)
    }
    return c.json(deletedUser)
})

users.post('/login', async (c) => {
    const authService = c.get('authService')
    const user = await c.req.json<IUser>()
    const getUser = c.get('usersService').getOne({ name: user.name })
    if (!getUser) {
        return c.text('not found user')
    }
    const token = await authService.login(getUser)
    return c.json({
        ...getUser,
        token
    })
})