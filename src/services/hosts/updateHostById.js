import prisma from "../../utils/prisma.js";
import { hostPublicFields } from "../../utils/publicFields.js";

// Geeft null terug als de host niet bestaat.
const updateHostById = async (id, data) => {
  const host = await prisma.host.findUnique({ where: { id } });

  if (!host) {
    return null;
  }

  return prisma.host.update({
    where: { id },
    data,
    select: hostPublicFields,
  });
};

export default updateHostById;
