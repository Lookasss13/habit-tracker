import { PrismaClient } from '@prisma/client'
import { neonConfig } from '@neondatabase/serverless'
import { PrismaNeon } from '@prisma/adapter-neon'
import ws from 'ws'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function getClient(): PrismaClient {
  if (globalForPrisma.prisma) return globalForPrisma.prisma
  neonConfig.webSocketConstructor = ws
  // PrismaNeon takes a PoolConfig object (not a Pool instance)
  const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! })
  const client = new PrismaClient({ adapter })
  if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = client
  return client
}

// Lazy proxy: PrismaClient is NOT constructed at module load time.
// This prevents build-time errors when DATABASE_URL is not yet available.
export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_t, prop) {
    const c = getClient()
    const v = (c as unknown as Record<string | symbol, unknown>)[prop]
    return typeof v === 'function' ? (v as (...args: unknown[]) => unknown).bind(c) : v
  },
})
