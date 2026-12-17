import prisma from "../../utils/prisma.js";
import { hostPublicFields } from "../../utils/publicFields.js";

// Haalt alle hosts op, optioneel gefilterd op naam
const getHosts = async (name) => {
  return prisma.host.findMany({
    where: { name },
    select: hostPublicFields,
  });
};

export default getHosts;
