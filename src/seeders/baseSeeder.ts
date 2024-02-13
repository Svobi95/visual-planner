import { type PrismaClient, type SeedSnapshot } from '@prisma/client'

export abstract class BaseSeeder {
  protected prisma: PrismaClient
  protected abstract seederName: string
  protected abstract seederVersion: number

  constructor(prisma: PrismaClient) {
    this.prisma = prisma
  }

  public async run(): Promise<void> {
    const lastSeed: SeedSnapshot | null =
      await this.prisma.seedSnapshot.findFirst({
        where: { name: this.seederName },
        orderBy: { createdAt: 'desc' },
      })

    const lastVersion = lastSeed ? lastSeed.version : 0
    if (lastVersion >= this.seederVersion) {
      console.log(
        `🌱  DB seeder [${this.seederName}]: last version (${lastVersion}) already seeded in the past, skipped now \x1b[0m`,
      )
      return
    }

    try {
      await this.prisma.seedSnapshot.create({
        data: {
          name: this.seederName,
          version: this.seederVersion,
        },
      })
      await this.seed()
      console.log(
        `🌱  DB seeder [${this.seederName}]: actual version (${this.seederVersion}) seeded right now \x1b[0m`,
      )
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
      console.error(`🌱  DB seeder [${this.seederName}]: error '${error}'`)
    }
  }

  protected abstract seed(): Promise<void>
}
