import { sign } from 'hono/jwt'
import type { JwtVariables } from 'hono/jwt';
import type { IUser } from '../users/type';
import type UsersService from '../users/service';

interface IAuthService {
    payload: JwtVariables
    secret: string
    usersService: UsersService

    login: (user: IUser) => Promise<string>
    logout: () => Promise<boolean>
    getPayload: () => JwtVariables
}

export default class AuthService implements IAuthService {
    constructor(public payload: JwtVariables, public secret: string, public usersService: UsersService) { }

    async login(user: IUser) {
        const payload = {
            sub: user.id,
            name: user.name,
            exp: Math.floor(Date.now() / 1000) + 60 * 60, // 1 hour expiration
        }
        const token = await sign(payload, this.secret)
        //add session in db
        return token
    }
    async logout() {
        //remove session in db
        return true
    }

    getPayload() {
        return this.payload
    }
}