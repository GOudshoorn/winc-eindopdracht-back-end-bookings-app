import prisma from "../../utils/prisma.js";

// alle properties op, optioneel gefilterd op locatie en/of prijs per nacht.
// dubbelcheck op float ipv integer voor prijs per nacht (dubbelcheck tijdens testen)
const getProperties = async (location, pricePerNight) => {
  return prisma.property.findMany({
    where: { location, pricePerNight },
  });
};

export default getProperties;
