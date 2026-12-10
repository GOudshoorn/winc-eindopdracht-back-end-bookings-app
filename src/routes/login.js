import { Router } from "express";
import login from "../services/auth/login.js";
import UnauthorizedError from "../errors/UnauthorizedError.js";
import { getCreateData } from "../utils/validation.js";

const router = Router();

// POST /login  → geeft { token } terug
router.post("/", async (req, res, next) => {
  try {
    const { username, password } = getCreateData(req.body, ["username", "password"]);
    const token = await login(username, password);

    if (!token) {
      throw new UnauthorizedError("Invalid credentials!");
    }

    res.status(200).json({ token });
  } catch (error) {
    next(error);
  }
});

export default router;
