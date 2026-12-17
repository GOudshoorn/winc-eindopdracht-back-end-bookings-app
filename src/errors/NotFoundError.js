import HttpError from "./HttpError.js";

// alleen gebruiken als iets NIET bestaat
class NotFoundError extends HttpError {
  constructor(resourceType, id) {
    super(404, `${resourceType} with id ${id} was not found`);
  }
}

export default NotFoundError;
