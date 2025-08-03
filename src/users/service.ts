import type { IUser } from './type';

type TQuery = Pick<IUser, 'name'>
interface IUserService {
    get(): IUser[]
    getOne(query: TQuery): IUser | undefined
    createOne(user: IUser): IUser
    updateOne(query: TQuery, newUser: IUser): IUser | null
    deleteOne(query: TQuery): IUser | null
}

export default class UsersService implements IUserService {
    private users: IUser[] = [
        {
            id: 0,
            name: "a",
        },
        {
            id: 1,
            name: "b",
        }
    ]
    get(): IUser[] {
        return this.users
    }
    getOne(query: TQuery): IUser | undefined {
        return this.users.find(user => user.name === query.name)
    }
    createOne(user: IUser): IUser {
        this.users.push(user)
        return user
    }
    updateOne(query: TQuery, newUser: IUser): IUser | null {
        const userIndex = this.users.findIndex(user => user.name === query.name)
        if (userIndex === -1) {
            return null
        }
        this.users[userIndex] = newUser
        return newUser
    }
    deleteOne(query: TQuery): IUser | null {
        const userIndex = this.users.findIndex(user => user.name === query.name)
        if (userIndex === -1) {
            return null
        }
        const [deletedUser] = this.users.splice(userIndex, 1)
        return deletedUser
    }
}