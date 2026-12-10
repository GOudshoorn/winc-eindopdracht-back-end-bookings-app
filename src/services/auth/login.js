import jwt from "jsonwebtoken";
import prisma from "../../utils/prisma.js";

// Geeft een JWT-token terug als username en wachtwoord kloppen, anders null.
const login = async (username, password) => {
  const user = await prisma.user.findUnique({ where: { username } });

  if (!user || user.password !== password) {
    return null;
  }

  return jwt.sign({ userId: user.id }, process.env.AUTH_SECRET_KEY, { expiresIn: "1h" });
};

export default login;
