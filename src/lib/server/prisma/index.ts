export * from '$prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '$prisma/client';
import { DATABASE_URL } from '$env/static/private';

const connectionString = DATABASE_URL;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });
export default prisma;
