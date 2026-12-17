import BadRequestError from "../errors/BadRequestError.js";



export const ensureExists = async (getById, resourceType, id) => {
  if (id === undefined) {
    return;
  }

  const item = await getById(id);

  if (!item) {
    throw new BadRequestError(`Invalid request: ${resourceType} with id ${id} does not exist`);
  }
};
