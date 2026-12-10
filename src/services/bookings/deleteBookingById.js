import prisma from "../../utils/prisma.js";

// Geeft null terug als de booking niet bestaat, anders het verwijderde id.
const deleteBookingById = async (id) => {
  const booking = await prisma.booking.findUnique({ where: { id } });

  if (!booking) {
    return null;
  }

  await prisma.booking.delete({ where: { id } });
  return id;
};

export default deleteBookingById;
