import prisma from "../../utils/prisma.js";
import { userPublicFields } from "../../utils/publicFields.js";

// Geeft null terug als de user niet bestaat.
const getUserById = async (id) => {
  return prisma.user.findUnique({ where: { id }, select: userPublicFields });
};

export default getUserById;
