export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { seedData } = await import('~/server/database/seed')
    await seedData()
  }
}
