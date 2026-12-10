import prisma from "../../utils/prisma.js";

const createReview = async (data) => {
  return prisma.review.create({
    data,
  });
};

export default createReview;
