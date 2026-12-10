import HttpError from "./HttpError.js";

// Gooi deze error als er geen of een ongeldig token is, of bij een mislukte login → 401.
class UnauthorizedError extends HttpError {
  constructor(message) {
    super(401, message);
  }
}

export default UnauthorizedError;
