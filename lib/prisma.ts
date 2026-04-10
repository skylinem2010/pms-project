import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const databaseUrl = process.env.DATABASE_URL ?? "file:./dev.db";

const prismaClient = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: databaseUrl }),
});

declare global {
  var prisma: PrismaClient | undefined;
}

export const prisma = global.prisma ?? prismaClient;

if (process.env.NODE_ENV !== "production") global.prisma = prisma;
