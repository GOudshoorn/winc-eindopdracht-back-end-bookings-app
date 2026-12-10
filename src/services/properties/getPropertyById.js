import prisma from "../../utils/prisma.js";

// Geeft null terug als de property niet bestaat.
const getPropertyById = async (id) => {
  return prisma.property.findUnique({ where: { id } });
};

export default getPropertyById;
