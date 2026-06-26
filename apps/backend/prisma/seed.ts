import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const mobile = process.env.SEED_SUPERADMIN_MOBILE || '+919999999999';
  const password = process.env.SEED_SUPERADMIN_PASSWORD || 'SuperAdmin@123';

  const existing = await prisma.user.findUnique({ where: { mobile } });
  if (existing) {
    console.log(`Superadmin already exists: ${mobile}`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: {
      mobile,
      passwordHash,
      role: UserRole.superadmin,
      locale: 'en',
      isActive: true,
    },
  });

  console.log(`Seeded superadmin: ${user.mobile} (id: ${user.id})`);
  console.log('Default password: SuperAdmin@123 (change in production)');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
