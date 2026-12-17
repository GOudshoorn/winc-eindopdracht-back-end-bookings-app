import { PrismaClient } from "@prisma/client";

// Eén gedeelde PrismaClient voor de hele applicatie

const prisma = new PrismaClient();

export default prisma;
