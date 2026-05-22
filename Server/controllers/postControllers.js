const postModel = require("../models/postModel");
const userModel = require("../models/userModel");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");

// CREATE POST
exports.createPost = async (req, res) => {
    try {
        const { title, category, description } = req.body;
        const thumbnail = req.files?.thumbnail;

        if (!title || !category || !description) {
            return res.status(400).json({ success: false, message: "Title, category, and description are required." });
        }

        let thumbnailUrl = null;
        if (thumbnail) {
            const file = Array.isArray(thumbnail) ? thumbnail[0] : thumbnail;
            const result = await cloudinary.uploader.upload(file.path, {
                resource_type: "image",
                folder: "blog-thumbnails"
            });
            thumbnailUrl = result.secure_url;
            fs.unlink(file.path, () => {});
        }

        const post = await postModel.create({
            title,
            category,
            description,
            thumbnail: thumbnailUrl,
            creator: req.user.userId
        });

        return res.status(201).json({ success: true, message: "Post created successfully.", data: { post } });
    } catch (error) {
        console.error("Create post error:", error);
        return res.status(500).json({ success: false, message: "Server error creating post." });
    }
};

// GET ALL POSTS
exports.getPosts = async (req, res) => {
    try {
        const posts = await postModel
            .find()
            .populate("creator", "name image")
            .sort({ createdAt: -1 });
        return res.status(200).json({ success: true, data: { posts } });
    } catch (error) {
        console.error("Get posts error:", error);
        return res.status(500).json({ success: false, message: "Server error fetching posts." });
    }
};

// GET SINGLE POST
exports.getPost = async (req, res) => {
    try {
        const post = await postModel
            .findById(req.params.id)
            .populate("creator", "name image");
        if (!post) {
            return res.status(404).json({ success: false, message: "Post not found." });
        }
        return res.status(200).json({ success: true, data: { post } });
    } catch (error) {
        console.error("Get post error:", error);
        return res.status(500).json({ success: false, message: "Server error fetching post." });
    }
};

// GET POSTS BY CATEGORY
exports.getCategoryPosts = async (req, res) => {
    try {
        const { category } = req.params;
        const posts = await postModel
            .find({ category })
            .populate("creator", "name image")
            .sort({ createdAt: -1 });
        return res.status(200).json({ success: true, data: { posts } });
    } catch (error) {
        console.error("Get category posts error:", error);
        return res.status(500).json({ success: false, message: "Server error." });
    }
};

// GET POSTS BY AUTHOR
exports.getAuthorPosts = async (req, res) => {
    try {
        const posts = await postModel
            .find({ creator: req.params.id })
            .populate("creator", "name image")
            .sort({ createdAt: -1 });
        return res.status(200).json({ success: true, data: { posts } });
    } catch (error) {
        console.error("Get author posts error:", error);
        return res.status(500).json({ success: false, message: "Server error." });
    }
};

// EDIT POST
exports.editPost = async (req, res) => {
    try {
        const post = await postModel.findById(req.params.id);
        if (!post) return res.status(404).json({ success: false, message: "Post not found." });

        if (post.creator.toString() !== req.user.userId) {
            return res.status(403).json({ success: false, message: "Not authorized to edit this post." });
        }

        const { title, category, description } = req.body;
        const thumbnail = req.files?.thumbnail;

        let thumbnailUrl = post.thumbnail;
        if (thumbnail) {
            // Delete old image from cloudinary if exists
            if (post.thumbnail) {
                const publicId = post.thumbnail.split("/").pop().split(".")[0];
                await cloudinary.uploader.destroy(`blog-thumbnails/${publicId}`).catch(() => {});
            }
            const file = Array.isArray(thumbnail) ? thumbnail[0] : thumbnail;
            const result = await cloudinary.uploader.upload(file.path, {
                resource_type: "image",
                folder: "blog-thumbnails"
            });
            thumbnailUrl = result.secure_url;
            fs.unlink(file.path, () => {});
        }

        const updatedPost = await postModel.findByIdAndUpdate(
            req.params.id,
            { title, category, description, thumbnail: thumbnailUrl },
            { new: true, runValidators: true }
        );

        return res.status(200).json({ success: true, message: "Post updated successfully.", data: { post: updatedPost } });
    } catch (error) {
        console.error("Edit post error:", error);
        return res.status(500).json({ success: false, message: "Server error updating post." });
    }
};

// DELETE POST
exports.deletePost = async (req, res) => {
    try {
        const post = await postModel.findById(req.params.id);
        if (!post) return res.status(404).json({ success: false, message: "Post not found." });

        if (post.creator.toString() !== req.user.userId) {
            return res.status(403).json({ success: false, message: "Not authorized to delete this post." });
        }

        if (post.thumbnail) {
            const publicId = post.thumbnail.split("/").pop().split(".")[0];
            await cloudinary.uploader.destroy(`blog-thumbnails/${publicId}`).catch(() => {});
        }

        await postModel.findByIdAndDelete(req.params.id);
        return res.status(200).json({ success: true, message: "Post deleted successfully." });
    } catch (error) {
        console.error("Delete post error:", error);
        return res.status(500).json({ success: false, message: "Server error deleting post." });
    }
};
