import { UserSeeder } from '~/seeders/userSeeder'
import { db } from '../db'

export async function seedData() {
  {
    await new UserSeeder(db).run()
  }
}
