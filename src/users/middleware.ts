import { createMiddleware } from 'hono/factory';
import UsersService from './service';

export type TUsersEnv = {
    Bindings: {
    },
    Variables: {
        usersService: UsersService
    }
}

export const usersProvider = createMiddleware<TUsersEnv>(async (c, next) => {
    c.set("usersService", new UsersService())
    await next()
})