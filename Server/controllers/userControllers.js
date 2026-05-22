const userModel = require("../models/userModel");
const cloudinary = require("cloudinary").v2;
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const fs = require("fs");

exports.Register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const image = req.files?.image;

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "Name, email, and password are required" });
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, message: "Password must be at least 6 characters long" });
        }

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ success: false, message: "User with this email already exists" });
        }

        let imgUrl = null;
        if (image) {
            const file = Array.isArray(image) ? image[0] : image;
            const result = await cloudinary.uploader.upload(file.path, {
                resource_type: "image",
                folder: "user-profiles"
            });
            imgUrl = result.secure_url;
            fs.unlink(file.path, () => {});
        }

        const newUser = await userModel.create({ name, email, image: imgUrl, password });
        const userResponse = newUser.toObject();
        delete userResponse.password;
        delete userResponse.__v;

        return res.status(201).json({
            success: true,
            message: "Registration successful!",
            data: { user: userResponse }
        });
    } catch (error) {
        console.error("Registration Error:", error);
        return res.status(500).json({ success: false, message: "Server error during registration." });
    }
};

exports.Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Please provide email and password" });
        }

        const user = await userModel.findOne({ email }).select("+password");
        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role },
            process.env.JWT_PASS,
            { expiresIn: process.env.JWT_EXPIRES_IN || "24h" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        await userModel.findByIdAndUpdate(user._id, { lastLogin: new Date() });

        const userResponse = user.toObject();
        delete userResponse.password;
        delete userResponse.__v;

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: { user: userResponse, token }
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ success: false, message: "Server error during login." });
    }
};

exports.Logout = async (req, res) => {
    try {
        res.cookie("token", "", { maxAge: 0, httpOnly: true });
        return res.status(200).json({ success: true, message: "Logged out successfully" });
    } catch (error) {
        console.error("Logout error:", error);
        return res.status(500).json({ success: false, message: "Server error during logout." });
    }
};

exports.getUser = async (req, res) => {
    try {
        const user = await userModel.findById(req.params.id).select("-password -__v");
        if (!user) return res.status(404).json({ success: false, message: "User not found." });
        return res.status(200).json({ success: true, data: { user } });
    } catch (error) {
        console.error("Get user error:", error);
        return res.status(500).json({ success: false, message: "Server error." });
    }
};

exports.getAuthors = async (req, res) => {
    try {
        const authors = await userModel.find().select("-password -__v");
        return res.status(200).json({ success: true, data: { authors } });
    } catch (error) {
        console.error("Get authors error:", error);
        return res.status(500).json({ success: false, message: "Server error." });
    }
};

exports.updateUser = async (req, res) => {
    try {
        if (req.user.userId !== req.params.id) {
            return res.status(403).json({ success: false, message: "Not authorized to update this profile." });
        }

        const { name, email, currentPassword, newPassword, confirmNewPassword } = req.body;
        const avatar = req.files?.avatar;

        const user = await userModel.findById(req.params.id).select("+password");
        if (!user) return res.status(404).json({ success: false, message: "User not found." });

        // Handle password change
        if (newPassword) {
            if (!currentPassword) {
                return res.status(400).json({ success: false, message: "Current password is required to set a new password." });
            }
            const isMatch = await bcrypt.compare(currentPassword, user.password);
            if (!isMatch) {
                return res.status(400).json({ success: false, message: "Current password is incorrect." });
            }
            if (newPassword !== confirmNewPassword) {
                return res.status(400).json({ success: false, message: "New passwords do not match." });
            }
            if (newPassword.length < 6) {
                return res.status(400).json({ success: false, message: "New password must be at least 6 characters." });
            }
            user.password = newPassword;
        }

        // Handle avatar upload
        if (avatar) {
            if (user.image) {
                // Try to delete old image
                try {
                    const parts = user.image.split("/");
                    const publicId = "user-profiles/" + parts[parts.length - 1].split(".")[0];
                    await cloudinary.uploader.destroy(publicId);
                } catch (e) {}
            }
            const file = Array.isArray(avatar) ? avatar[0] : avatar;
            const result = await cloudinary.uploader.upload(file.path, {
                resource_type: "image",
                folder: "user-profiles"
            });
            user.image = result.secure_url;
            fs.unlink(file.path, () => {});
        }

        if (name) user.name = name;
        if (email) user.email = email;

        await user.save();

        const userResponse = user.toObject();
        delete userResponse.password;
        delete userResponse.__v;

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            data: { user: userResponse }
        });
    } catch (error) {
        console.error("Update user error:", error);
        return res.status(500).json({ success: false, message: "Server error updating profile." });
    }
};
