import prisma from "../../utils/prisma.js";

// Haalt alle bookings op eventueel op basis van userId
const getBookings = async (userId) => {
  return prisma.booking.findMany({
    where: { userId },
  });
};

export default getBookings;
