import prisma from "../../utils/prisma.js";
import { userPublicFields } from "../../utils/publicFields.js";

// Haalt alle users op, optioneel gefilterd op username en/of email.
// Een filter die undefined is, negeert Prisma automatisch.
const getUsers = async (username, email) => {
  return prisma.user.findMany({
    where: { username, email },
    select: userPublicFields,
  });
};

export default getUsers;
