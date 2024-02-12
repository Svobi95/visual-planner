import { BaseSeeder } from './baseSeeder'
import { hash } from 'argon2'

const DEFAULT_USER = {
  name: 'Admin',
  email: 'Admin@admin.com',
  password: await hash('EMx@Z6yy@1760{1*'),
  emailVerified: new Date(),
}

export class UserSeeder extends BaseSeeder {
  protected seederName = 'User'
  protected seederVersion = 1

  protected async seed(): Promise<void> {
    const user = await this.prisma.user.findFirst({
      where: { email: DEFAULT_USER.email },
    })

    if (!user)
      await this.prisma.user.create({
        data: DEFAULT_USER,
      })
  }
}
