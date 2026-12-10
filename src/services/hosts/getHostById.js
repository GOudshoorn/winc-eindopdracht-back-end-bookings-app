import prisma from "../../utils/prisma.js";
import { hostPublicFields } from "../../utils/publicFields.js";

// Geeft null terug als de host niet bestaat.
const getHostById = async (id) => {
  return prisma.host.findUnique({ where: { id }, select: hostPublicFields });
};

export default getHostById;
