import prisma from "../../utils/prisma.js";

// Geeft null terug als de property niet bestaat.
const updatePropertyById = async (id, data) => {
  const property = await prisma.property.findUnique({ where: { id } });

  if (!property) {
    return null;
  }

  return prisma.property.update({
    where: { id },
    data,
  });
};

export default updatePropertyById;
