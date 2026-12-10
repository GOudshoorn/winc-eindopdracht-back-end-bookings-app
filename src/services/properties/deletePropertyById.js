import prisma from "../../utils/prisma.js";

// Geeft null terug als de property niet bestaat, anders het verwijderde id.
const deletePropertyById = async (id) => {
  const property = await prisma.property.findUnique({ where: { id } });

  if (!property) {
    return null;
  }

  // Bookings en reviews van deze property worden automatisch mee
  // verwijderd door onDelete: Cascade in schema.prisma.
  await prisma.property.delete({ where: { id } });
  return id;
};

export default deletePropertyById;
