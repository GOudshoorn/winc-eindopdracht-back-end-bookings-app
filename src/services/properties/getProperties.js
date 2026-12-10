import prisma from "../../utils/prisma.js";

// Haalt alle properties op, optioneel gefilterd op locatie en/of prijs per nacht.
// pricePerNight moet al een getal zijn: de route zet de querytekst om.
const getProperties = async (location, pricePerNight) => {
  return prisma.property.findMany({
    where: { location, pricePerNight },
  });
};

export default getProperties;
