import prisma from "../../utils/prisma.js";
import { userPublicFields } from "../../utils/publicFields.js";

const createUser = async (data) => {
  return prisma.user.create({
    data,
    select: userPublicFields,
  });
};

export default createUser;
