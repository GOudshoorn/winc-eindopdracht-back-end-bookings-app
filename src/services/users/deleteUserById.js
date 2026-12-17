import prisma from "../../utils/prisma.js";

// Geeft null terug als de user niet bestaat, anders het verwijderde id.
const deleteUserById = async (id) => {
  const user = await prisma.user.findUnique({ where: { id } });

  if (!user) {
    return null;
  }

  // bookings van deze user worden ook verwijderd (check prisma schema)
  await prisma.user.delete({ where: { id } });
  return id;
};

export default deleteUserById;
