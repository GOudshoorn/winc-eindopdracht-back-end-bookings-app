import HttpError from "./HttpError.js";


class BadRequestError extends HttpError {
  constructor(message) {
    super(400, message);
  }
}

export default BadRequestError;
