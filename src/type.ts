import type { TAuthEnv } from './auth/middleware';
import type { TUsersEnv } from './users/middleware';

export type TAppEnv = TUsersEnv & TAuthEnv