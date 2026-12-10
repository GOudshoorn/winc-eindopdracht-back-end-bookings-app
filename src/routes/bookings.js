import { Router } from "express";
import getBookings from "../services/bookings/getBookings.js";
import getBookingById from "../services/bookings/getBookingById.js";
import createBooking from "../services/bookings/createBooking.js";
import updateBookingById from "../services/bookings/updateBookingById.js";
import deleteBookingById from "../services/bookings/deleteBookingById.js";
import getUserById from "../services/users/getUserById.js";
import getPropertyById from "../services/properties/getPropertyById.js";
import auth from "../middleware/auth.js";
import NotFoundError from "../errors/NotFoundError.js";
import { getCreateData, getUpdateData } from "../utils/validation.js";
import { ensureExists } from "../utils/relations.js";

const router = Router();

// Velden die een client mag meesturen bij POST (allemaal verplicht) en PUT (optioneel)
const BOOKING_FIELDS = [
  "userId",
  "propertyId",
  "checkinDate",
  "checkoutDate",
  "numberOfGuests",
  "totalPrice",
  "bookingStatus",
];

// GET /bookings  (optioneel: ?userId=...)
router.get("/", async (req, res, next) => {
  try {
    const { userId } = req.query;
    const bookings = await getBookings(userId);
    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
});

// POST /bookings
router.post("/", auth, async (req, res, next) => {
  try {
    const data = getCreateData(req.body, BOOKING_FIELDS);

    // Bestaan de gekoppelde records echt? Anders 400
    await ensureExists(getUserById, "User", data.userId);
    await ensureExists(getPropertyById, "Property", data.propertyId);

    const booking = await createBooking(data);
    res.status(201).json(booking);
  } catch (error) {
    next(error);
  }
});

// GET /bookings/:id
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const booking = await getBookingById(id);

    if (!booking) {
      throw new NotFoundError("Booking", id);
    }

    res.status(200).json(booking);
  } catch (error) {
    next(error);
  }
});

// PUT /bookings/:id
router.put("/:id", auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = getUpdateData(req.body, BOOKING_FIELDS);

    // Bestaan de gekoppelde records echt? Anders 400
    await ensureExists(getUserById, "User", data.userId);
    await ensureExists(getPropertyById, "Property", data.propertyId);

    const booking = await updateBookingById(id, data);

    if (!booking) {
      throw new NotFoundError("Booking", id);
    }

    res.status(200).json(booking);
  } catch (error) {
    next(error);
  }
});

// DELETE /bookings/:id
router.delete("/:id", auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedId = await deleteBookingById(id);

    if (!deletedId) {
      throw new NotFoundError("Booking", id);
    }

    res.status(200).json({ message: `Booking with id ${id} was deleted` });
  } catch (error) {
    next(error);
  }
});

export default router;
