import { Prisma } from "@prisma/client";
import HttpError from "../errors/HttpError.js";

// Centrale foutafhandeling: alle routes geven hun error door met next(error).
// Express herkent error-middleware aan de vier parameters, dus `next` moet
// in de lijst blijven staan, ook al gebruiken we hem niet.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // Onze eigen errors: NotFoundError, BadRequestError, UnauthorizedError
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  // Body is geen geldige JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body is not valid JSON" });
  }

  // Verkeerd type in de data, bijvoorbeeld tekst waar een getal hoort
  if (err instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json({ message: "Invalid data in request" });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    // P2002: unieke waarde bestaat al (bijvoorbeeld een username)
    if (err.code === "P2002") {
      return res.status(400).json({ message: `${err.meta?.target ?? "Value"} already exists` });
    }
    // P2025: record bestaat niet (meer)
    if (err.code === "P2025") {
      return res.status(404).json({ message: "Record was not found" });
    }
  }

  console.error(err);
  res
    .status(500)
    .json({ message: "An error occurred on the server, please double-check your request!" });
};

export default errorHandler;
