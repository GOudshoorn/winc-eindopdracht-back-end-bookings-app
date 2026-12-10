import prisma from "../../utils/prisma.js";

// Geeft null terug als de review niet bestaat.
const updateReviewById = async (id, data) => {
  const review = await prisma.review.findUnique({ where: { id } });

  if (!review) {
    return null;
  }

  return prisma.review.update({
    where: { id },
    data,
  });
};

export default updateReviewById;
