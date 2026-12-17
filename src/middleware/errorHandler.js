import { Prisma } from "@prisma/client";
import HttpError from "../errors/HttpError.js";

// De centrale error-handler. BELANGRIJK: Als laatste neerzetten in index.js, na alle routes. Anders worden errors in de routes niet opgevangen.

const errorHandler = (err, req, res, next) => {
  // Hier zet ik de zelfgemaakte errors neer. 
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  // ongeldige JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body is not valid JSON" });
  }

  // Verkeerd type data 
  if (err instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json({ message: "Invalid data in request" });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    // UNieke waarde bestaat al → 400
    if (err.code === "P2002") {
      return res.status(400).json({ message: `${err.meta?.target ?? "Value"} already exists` });
    }
    // BEstaat niet meer → 404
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
