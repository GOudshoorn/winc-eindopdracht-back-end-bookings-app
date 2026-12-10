import prisma from "../../utils/prisma.js";

// Geeft null terug als de user niet bestaat, anders het verwijderde id.
const deleteUserById = async (id) => {
  const user = await prisma.user.findUnique({ where: { id } });

  if (!user) {
    return null;
  }

  // Bookings en reviews van deze user worden automatisch mee
  // verwijderd door onDelete: Cascade in schema.prisma.
  await prisma.user.delete({ where: { id } });
  return id;
};

export default deleteUserById;
