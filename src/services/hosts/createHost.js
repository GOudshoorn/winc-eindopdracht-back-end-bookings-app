import prisma from "../../utils/prisma.js";
import { hostPublicFields } from "../../utils/publicFields.js";

const createHost = async (data) => {
  return prisma.host.create({
    data,
    select: hostPublicFields,
  });
};

export default createHost;
