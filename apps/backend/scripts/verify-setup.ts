/**
 * Verify local backend setup: Prisma connection + permissions.yaml load.
 *
 * Usage: pnpm --filter @audit/backend exec tsx scripts/verify-setup.ts
 */
import { readFileSync } from 'fs';
import { join } from 'path';
import * as yaml from 'js-yaml';
import { PrismaClient } from '@prisma/client';

async function main() {
  const policyPath = join(process.cwd(), 'permissions.yaml');
  const policy = yaml.load(readFileSync(policyPath, 'utf8')) as { version: number };
  console.log(`permissions.yaml loaded (version ${policy.version})`);

  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    console.log('Prisma connected to database');
  } catch (err) {
    console.warn('Prisma connect failed (is PostgreSQL running?):', (err as Error).message);
  } finally {
    await prisma.$disconnect();
  }

  console.log('Setup verification complete');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
