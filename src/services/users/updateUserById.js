import prisma from "../../utils/prisma.js";
import { userPublicFields } from "../../utils/publicFields.js";

// Geeft null terug als de user niet bestaat.
const updateUserById = async (id, data) => {
  const user = await prisma.user.findUnique({ where: { id } });

  if (!user) {
    return null;
  }

  return prisma.user.update({
    where: { id },
    data,
    select: userPublicFields,
  });
};

export default updateUserById;
