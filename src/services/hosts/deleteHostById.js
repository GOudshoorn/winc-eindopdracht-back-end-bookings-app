import prisma from "../../utils/prisma.js";

// Geeft null terug als de host niet bestaat, anders het verwijderde id.
const deleteHostById = async (id) => {
  const host = await prisma.host.findUnique({ where: { id } });

  if (!host) {
    return null;
  }

  //properties en bookings worden ook verwijderd (check prisma schema)
  await prisma.host.delete({ where: { id } });
  return id;
};

export default deleteHostById;
