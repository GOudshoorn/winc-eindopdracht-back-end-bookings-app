import prisma from "../../utils/prisma.js";

// Geeft null terug als de review niet bestaat.
const getReviewById = async (id) => {
  return prisma.review.findUnique({ where: { id } });
};

export default getReviewById;
