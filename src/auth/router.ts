import { Hono } from 'hono';
import type { TAppEnv } from '../type';

export const auth = new Hono<TAppEnv>().basePath('/api/auth')

//xh -A=bearer
//   --auth=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjAsIm5hbWUiOiJhIiwiZXhwIjoxNzU0MjQ3MzI1fQ.fO-SpjNqsdcHVo8eeDSt1SrYVbYSKEQIFF6dAHbDurE
//   :8000/api/auth/logout
auth.get('/logout', async (c) => {
    const authService = c.get('authService')
    const ok = await authService.logout()
    return c.json({
        ok
    })
})