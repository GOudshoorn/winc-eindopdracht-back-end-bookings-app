import prisma from "../../utils/prisma.js";

const createBooking = async (data) => {
  return prisma.booking.create({
    data,
  });
};

export default createBooking;
