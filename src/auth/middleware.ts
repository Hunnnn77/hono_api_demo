import { createMiddleware } from 'hono/factory';
import AuthService from './service';
import type { JwtVariables } from 'hono/jwt';
import type { TAppEnv } from '../type';

export type TAuthEnv = {
    Variables: {
        authService: AuthService
    } & JwtVariables,
    Bindings: {
        JWT_SECRET: string
    }
}

export const authProvider = createMiddleware<TAppEnv>(async (c, next) => {
    const arg = {
        payload: c.get('jwtPayload'),
        secret: c.env.JWT_SECRET,
        usersService: c.get("usersService")
    }

    c.set("authService", new AuthService(arg.payload, arg.secret, arg.usersService))
    await next()
})