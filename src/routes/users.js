import { Router } from "express";
import getUsers from "../services/users/getUsers.js";
import getUserById from "../services/users/getUserById.js";
import createUser from "../services/users/createUser.js";
import updateUserById from "../services/users/updateUserById.js";
import deleteUserById from "../services/users/deleteUserById.js";
import auth from "../middleware/auth.js";
import NotFoundError from "../errors/NotFoundError.js";
import { getCreateData, getUpdateData } from "../utils/validation.js";

const router = Router();

// Velden die een client mag meesturen bij POST (allemaal verplicht) en PUT (optioneel)
const USER_FIELDS = [
  "username",
  "password",
  "name",
  "email",
  "phoneNumber",
  "pictureUrl",
];

// GET /users  (optioneel: ?username=...&email=...)
router.get("/", async (req, res, next) => {
  try {
    const { username, email } = req.query;
    const users = await getUsers(username, email);
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
});

// POST /users
router.post("/", auth, async (req, res, next) => {
  try {
    const data = getCreateData(req.body, USER_FIELDS);
    const user = await createUser(data);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

// GET /users/:id
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);

    if (!user) {
      throw new NotFoundError("User", id);
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

// PUT /users/:id
router.put("/:id", auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = getUpdateData(req.body, USER_FIELDS);
    const user = await updateUserById(id, data);

    if (!user) {
      throw new NotFoundError("User", id);
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

// DELETE /users/:id
router.delete("/:id", auth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedId = await deleteUserById(id);

    if (!deletedId) {
      throw new NotFoundError("User", id);
    }

    res.status(200).json({ message: `User with id ${id} was deleted` });
  } catch (error) {
    next(error);
  }
});

export default router;
