import * as Sentry from "@sentry/node";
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

if (!process.env.AUTH_SECRET_KEY) {
  throw new Error("AUTH_SECRET_KEY is missing in .env");
}

const app = express();

app.use(express.json());

// Testpagina draait op localhost

app.use(express.static(fileURLToPath(new URL("../public", import.meta.url))));

app.use("/users", usersRouter);
app.use("/login", loginRouter);
app.use("/hosts", hostsRouter);
app.use("/properties", propertiesRouter);
app.use("/bookings", bookingsRouter);
app.use("/reviews", reviewsRouter);

{/*MIJN SENTRY ERROR ROUTE TEST 
app.get("/debug-sentry", (req, res) => {
  throw new Error("Sentry Test!");
});

app.get("/debug-sentry-async", async (req, res, next) => {
  try {
    throw new Error("Async Sentry-test");
  } catch (err) {
    next(err);
  }
});
*/}


Sentry.setupExpressErrorHandler(app);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is listening on port 3000");
});
