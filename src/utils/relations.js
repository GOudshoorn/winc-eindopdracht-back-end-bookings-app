import BadRequestError from "../errors/BadRequestError.js";

// Controleert of een gerelateerd record (user, property of host) bestaat.
// Nodig omdat schema.prisma `relationMode = "prisma"` gebruikt: de database
// controleert foreign keys dan niet zelf, dus een verzonnen id zou gewoon
// opgeslagen worden.
//
// - getById: een bestaande service, bijvoorbeeld getUserById (findUnique)
// - id undefined: het veld zit niet in de body (kan bij PUT), dan niets checken
export const ensureExists = async (getById, resourceType, id) => {
  if (id === undefined) {
    return;
  }

  const item = await getById(id);

  if (!item) {
    throw new BadRequestError(`Invalid request: ${resourceType} with id ${id} does not exist`);
  }
};
