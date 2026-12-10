import HttpError from "./HttpError.js";

// Gooi deze error in een route als een resource niet bestaat → 404.
class NotFoundError extends HttpError {
  constructor(resourceType, id) {
    super(404, `${resourceType} with id ${id} was not found`);
  }
}

export default NotFoundError;
