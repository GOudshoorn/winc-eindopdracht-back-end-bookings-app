import prisma from "../../utils/prisma.js";

// Haalt alle bookings op, optioneel gefilterd op userId.
const getBookings = async (userId) => {
  return prisma.booking.findMany({
    where: { userId },
  });
};

export default getBookings;
