import "dotenv/config";
import { fileURLToPath } from "node:url";
import express from "express";
import usersRouter from "./routes/users.js";
import loginRouter from "./routes/login.js";
import hostsRouter from "./routes/hosts.js";
import propertiesRouter from "./routes/properties.js";
import bookingsRouter from "./routes/bookings.js";
import reviewsRouter from "./routes/reviews.js";
import errorHandler from "./middleware/errorHandler.js";

// Zonder secret kunnen we geen tokens maken of controleren: dan meteen stoppen
if (!process.env.AUTH_SECRET_KEY) {
  throw new Error("AUTH_SECRET_KEY is missing in .env");
}

const app = express();

app.use(express.json());

// Testpagina op http://localhost:3000 (public/index.html)
app.use(express.static(fileURLToPath(new URL("../public", import.meta.url))));

app.use("/users", usersRouter);
app.use("/login", loginRouter);
app.use("/hosts", hostsRouter);
app.use("/properties", propertiesRouter);
app.use("/bookings", bookingsRouter);
app.use("/reviews", reviewsRouter);

// Moet ná alle routes staan, anders vangt hij hun errors niet op
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is listening on port 3000");
});
