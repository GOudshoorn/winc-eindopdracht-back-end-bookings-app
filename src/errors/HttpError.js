// Basisklasse voor alle errors die een eigen HTTP-statuscode hebben.
// De errorHandler-middleware leest `statusCode` uit en stuurt die terug.
class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
  }
}

export default HttpError;
