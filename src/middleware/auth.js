import jwt from "jsonwebtoken";
import UnauthorizedError from "../errors/UnauthorizedError.js";

// Zet deze middleware op elke POST-, PUT- en DELETE-route.
// Het token mag met of zonder "Bearer " ervoor in de Authorization-header staan.
const auth = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) {
    return next(new UnauthorizedError("You cannot access this operation without a token!"));
  }

  const token = header.startsWith("Bearer ") ? header.slice(7) : header;

  try {
    req.user = jwt.verify(token, process.env.AUTH_SECRET_KEY);
    next();
  } catch {
    next(new UnauthorizedError("Invalid token provided!"));
  }
};

export default auth;
