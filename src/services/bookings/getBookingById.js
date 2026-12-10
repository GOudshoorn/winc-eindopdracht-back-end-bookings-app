import prisma from "../../utils/prisma.js";

// Geeft null terug als de booking niet bestaat.
const getBookingById = async (id) => {
  return prisma.booking.findUnique({ where: { id } });
};

export default getBookingById;
