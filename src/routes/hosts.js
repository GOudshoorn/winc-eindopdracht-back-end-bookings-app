import { Router } from "express";
import getHosts from "../services/hosts/getHosts.js";
import getHostById from "../services/hosts/getHostById.js";
import createHost from "../services/hosts/createHost.js";
import updateHostById from "../services/hosts/updateHostById.js";
import deleteHostById from "../services/hosts/deleteHostById.js";
import auth from "../middleware/auth.js";
import NotFoundError from "../errors/NotFoundError.js";
import { getCreateData, getUpdateData } from "../utils/validation.js";

const router = Router();

// Velden die een client mag meesturen bij POST (allemaal verplicht) en PUT (optioneel)
const HOST_FIELDS = [
  "username",
  "password",
  "name",
  "email",
  "phoneNumber",
  "pictureUrl",
  "aboutMe",
];

// GET /hosts  (optioneel: ?name=...)
router.get("/", async (req, res, next) => {
  try {
    const { name } = req.query;
    const hosts = await getHosts(name);
    res.status(200).json(hosts);
  } catch (error) {
    next(error);
  }
});

// POST /hosts
router.post("/", auth, async (req, res, next) => {
  try {
    const data = getCreateData(req.body, HOST_FIELDS);
    const host = await createHost(data);
    res.status(201).json(host);
  } catch (error) {
    next(error);
  }
});

// GET /hosts/:id
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const host = await getHostById(id);

    if (!host) {
      throw new NotFoundError("Host", id);
    }

    res.status(200).json(host);
  } catch (error) {
    next(error);
  }
});

// PUT /hosts/:id
router.put("/:id", auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = getUpdateData(req.body, HOST_FIELDS);
    const host = await updateHostById(id, data);

    if (!host) {
      throw new NotFoundError("Host", id);
    }

    res.status(200).json(host);
  } catch (error) {
    next(error);
  }
});

// DELETE /hosts/:id
router.delete("/:id", auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedId = await deleteHostById(id);

    if (!deletedId) {
      throw new NotFoundError("Host", id);
    }

    res.status(200).json({ message: `Host with id ${id} was deleted` });
  } catch (error) {
    next(error);
  }
});

export default router;
