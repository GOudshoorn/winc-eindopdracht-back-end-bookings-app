import { PrismaClient } from "@prisma/client";

// Eén gedeelde PrismaClient voor de hele app.
// Elke `new PrismaClient()` opent een eigen pool met databaseverbindingen,
// dus alle services importeren deze ene instantie.
const prisma = new PrismaClient();

export default prisma;
