import jwt from "jsonwebtoken";
import UnauthorizedError from "../errors/UnauthorizedError.js";

// Deze middleware op ELKE post, put, patch of delete route met een token. 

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
