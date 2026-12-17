import prisma from "../../utils/prisma.js";

const createProperty = async (data) => {
  return prisma.property.create({
    data,
  });
};

export default createProperty;

