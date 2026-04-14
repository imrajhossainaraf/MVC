import express from "express";
import error from "../controllers/error.js";
import homeHtml from "../controllers/homeHtml.js";
import usersController from "../controllers/users.js";
import handlePost from "../controllers/handlePost.js";
import updateUser from "../controllers/updateUser.js";
import deleteUser from "../controllers/deleteUser.js";

const router = express.Router();

router.get("/",homeHtml);
router.get("/users", usersController);
router.post("/users", handlePost);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
router.get("/{*any}", error);

export default router;
