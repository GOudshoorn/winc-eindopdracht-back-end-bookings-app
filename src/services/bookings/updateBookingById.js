import prisma from "../../utils/prisma.js";

// Geeft null terug als de booking niet bestaat.
const updateBookingById = async (id, data) => {
  const booking = await prisma.booking.findUnique({ where: { id } });

  if (!booking) {
    return null;
  }

  return prisma.booking.update({
    where: { id },
    data,
  });
};

export default updateBookingById;
