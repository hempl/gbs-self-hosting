import "dotenv/config"
import { defineConfig, env } from "prisma/config"

const getDatabaseUrl = () => {
  try {
    return env("DIRECT_URL")
  } catch {
    return "no_database_url"
  }
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: getDatabaseUrl(),
  },
})
