import { Router } from "express";
import getReviews from "../services/reviews/getReviews.js";
import getReviewById from "../services/reviews/getReviewById.js";
import createReview from "../services/reviews/createReview.js";
import updateReviewById from "../services/reviews/updateReviewById.js";
import deleteReviewById from "../services/reviews/deleteReviewById.js";
import getUserById from "../services/users/getUserById.js";
import getPropertyById from "../services/properties/getPropertyById.js";
import auth from "../middleware/auth.js";
import NotFoundError from "../errors/NotFoundError.js";
import { getCreateData, getUpdateData } from "../utils/validation.js";
import { ensureExists } from "../utils/relations.js";

const router = Router();

// Velden die een client mag meesturen bij POST (allemaal verplicht) en PUT (optioneel)
const REVIEW_FIELDS = [
  "userId",
  "propertyId",
  "rating",
  "comment",
];

// GET /reviews
router.get("/", async (req, res, next) => {
  try {
    const reviews = await getReviews();
    res.status(200).json(reviews);
  } catch (error) {
    next(error);
  }
});

// POST /reviews
router.post("/", auth, async (req, res, next) => {
  try {
    const data = getCreateData(req.body, REVIEW_FIELDS);

    // Bestaan de gekoppelde records echt? Anders 400
    await ensureExists(getUserById, "User", data.userId);
    await ensureExists(getPropertyById, "Property", data.propertyId);

    const review = await createReview(data);
    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
});

// GET /reviews/:id
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const review = await getReviewById(id);

    if (!review) {
      throw new NotFoundError("Review", id);
    }

    res.status(200).json(review);
  } catch (error) {
    next(error);
  }
});

// PUT /reviews/:id
router.put("/:id", auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = getUpdateData(req.body, REVIEW_FIELDS);

    // Bestaan de gekoppelde records echt? Anders 400
    await ensureExists(getUserById, "User", data.userId);
    await ensureExists(getPropertyById, "Property", data.propertyId);

    const review = await updateReviewById(id, data);

    if (!review) {
      throw new NotFoundError("Review", id);
    }

    res.status(200).json(review);
  } catch (error) {
    next(error);
  }
});

// DELETE /reviews/:id
router.delete("/:id", auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedId = await deleteReviewById(id);

    if (!deletedId) {
      throw new NotFoundError("Review", id);
    }

    res.status(200).json({ message: `Review with id ${id} was deleted` });
  } catch (error) {
    next(error);
  }
});

export default router;
