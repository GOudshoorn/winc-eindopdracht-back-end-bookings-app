import prisma from "../../utils/prisma.js";

// Geeft null terug als de review niet bestaat, anders het verwijderde id.
const deleteReviewById = async (id) => {
  const review = await prisma.review.findUnique({ where: { id } });

  if (!review) {
    return null;
  }

  await prisma.review.delete({ where: { id } });
  return id;
};

export default deleteReviewById;
