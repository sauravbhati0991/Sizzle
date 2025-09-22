import { PrismaClient as MongoPrisma } from '../../prisma/generated/mongodb/';
import { PrismaClient as PostgresPrisma } from '../../prisma/generated/postgres';

export const mongo = new MongoPrisma();
export const postgres = new PostgresPrisma();
