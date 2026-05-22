const express = require("express");
const { Register, Login, Logout, getUser, getAuthors, updateUser } = require("../controllers/userControllers");
const { upload } = require("../utils/multer");
const authMiddleware = require("../middleware/authMiddleware");

const userRouter = express.Router();

userRouter.post("/register", upload.fields([{ name: "image", maxCount: 1 }]), Register);
userRouter.post("/login", Login);
userRouter.get("/logout", Logout);
userRouter.get("/", getAuthors);
userRouter.get("/:id", getUser);
userRouter.patch("/:id", authMiddleware, upload.fields([{ name: "avatar", maxCount: 1 }]), updateUser);

module.exports = userRouter;
