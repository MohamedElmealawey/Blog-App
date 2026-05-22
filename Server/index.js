const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { connectDB } = require("./config/connectDB");
const connectCloudinary = require("./utils/cloudinary");
const userRouter = require("./routes/userRoutes");
const postRouter = require("./routes/postRoutes");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
}));
app.use(cookieParser());

const port = process.env.PORT || 4000;

app.get("/", (req, res) => {
    res.send("Blog API running");
});

app.use("/api/user", userRouter);
app.use("/api/posts", postRouter);

connectCloudinary();
connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server is running at port ${port}`);
    });
});
