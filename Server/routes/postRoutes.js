const express = require("express");
const {
    createPost,
    getPosts,
    getPost,
    getCategoryPosts,
    getAuthorPosts,
    editPost,
    deletePost
} = require("../controllers/postControllers");
const authMiddleware = require("../middleware/authMiddleware");
const { upload } = require("../utils/multer");

const postRouter = express.Router();

postRouter.post("/", authMiddleware, upload.fields([{ name: "thumbnail", maxCount: 1 }]), createPost);
postRouter.get("/", getPosts);
postRouter.get("/:id", getPost);
postRouter.get("/categories/:category", getCategoryPosts);
postRouter.get("/users/:id", getAuthorPosts);
postRouter.patch("/:id", authMiddleware, upload.fields([{ name: "thumbnail", maxCount: 1 }]), editPost);
postRouter.delete("/:id", authMiddleware, deletePost);

module.exports = postRouter;
