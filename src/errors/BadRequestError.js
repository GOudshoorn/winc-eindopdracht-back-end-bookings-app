import HttpError from "./HttpError.js";

// Gooi deze error als de request-body ontbreekt of onjuist is → 400.
class BadRequestError extends HttpError {
  constructor(message) {
    super(400, message);
  }
}

export default BadRequestError;
