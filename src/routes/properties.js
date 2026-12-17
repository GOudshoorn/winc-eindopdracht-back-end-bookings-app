
import { Router } from "express";
import getProperties from "../services/properties/getProperties.js";
import getPropertyById from "../services/properties/getPropertyById.js";
import createProperty from "../services/properties/createProperty.js";
import updatePropertyById from "../services/properties/updatePropertyById.js";
import deletePropertyById from "../services/properties/deletePropertyById.js";
import getHostById from "../services/hosts/getHostById.js";
import auth from "../middleware/auth.js";
import NotFoundError from "../errors/NotFoundError.js";
import BadRequestError from "../errors/BadRequestError.js";
import { getCreateData, getUpdateData } from "../utils/validation.js";
import { ensureExists } from "../utils/relations.js";

const router = Router();

// Velden die een client mag meesturen bij POST (allemaal verplicht) en PUT (optioneel)
const PROPERTY_FIELDS = [
  "hostId",
  "title",
  "description",
  "location",
  "pricePerNight",
  "bedroomCount",
  "bathRoomCount",
  "maxGuestCount",
  "rating",
];

// GET /properties  (optioneel: ?location=...&pricePerNight=...)
router.get("/", async (req, res, next) => {
  try {
    const { location } = req.query;

    // Querywaarden zijn altijd tekst, Prisma verwacht voor pricePerNight een getal
    let pricePerNight;
    if (req.query.pricePerNight !== undefined) {
      pricePerNight = Number(req.query.pricePerNight);
      if (Number.isNaN(pricePerNight)) {
        throw new BadRequestError("pricePerNight must be a number");
      }
    }

    const properties = await getProperties(location, pricePerNight);
    res.status(200).json(properties);
  } catch (error) {
    next(error);
  }
});

// POST /properties
router.post("/", auth, async (req, res, next) => {
  try {
    const data = getCreateData(req.body, PROPERTY_FIELDS);

    // Bestaan de gekoppelde records echt? Anders 400
    await ensureExists(getHostById, "Host", data.hostId);

    const property = await createProperty(data);
    res.status(201).json(property);
  } catch (error) {
    next(error);
  }
});

// GET /properties/:id
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const property = await getPropertyById(id);

    if (!property) {
      throw new NotFoundError("Property", id);
    }

    res.status(200).json(property);
  } catch (error) {
    next(error);
  }
});

// PUT /properties/:id
router.put("/:id", auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = getUpdateData(req.body, PROPERTY_FIELDS);

    // Bestaan de gekoppelde records echt? Anders 400
    await ensureExists(getHostById, "Host", data.hostId);

    const property = await updatePropertyById(id, data);

    if (!property) {
      throw new NotFoundError("Property", id);
    }

    res.status(200).json(property);
  } catch (error) {
    next(error);
  }
});

// DELETE /properties/:id
router.delete("/:id", auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedId = await deletePropertyById(id);

    if (!deletedId) {
      throw new NotFoundError("Property", id);
    }

    res.status(200).json({ message: `Property with id ${id} was deleted` });
  } catch (error) {
    next(error);
  }
});

export default router;
