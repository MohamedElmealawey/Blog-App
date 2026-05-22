const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true,
        minlength: [3, "Title must be at least 3 characters"],
        maxlength: [200, "Title cannot exceed 200 characters"]
    },
    category: {
        type: String,
        required: [true, "Category is required"],
        enum: ["Agriculture", "Business", "Education", "Entertainment", "Art", "Investment",
               "Uncategorized", "Weather", "Technology", "Travel", "Food", "Fitness",
               "Lifestyle", "Music", "Gaming", "Photography", "Health"]
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        minlength: [10, "Description must be at least 10 characters"]
    },
    thumbnail: {
        type: String,
        default: null
    },
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

const postModel = mongoose.model("Post", postSchema);
module.exports = postModel;
