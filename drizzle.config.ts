import 'dotenv/config'
import {defineConfig} from 'drizzle-kit'

export default defineConfig({
  schema: './libs/user/database/src/lib/schema.ts',
  out: './libs/user/database/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})

