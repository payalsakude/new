const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

// MongoDB connection string with correct user/password
const MONGODB_URI = "mongodb+srv://sakudep_db:payal123@cluster0.h7gimai.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Model
const User = require("./models/user");

// Register API
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        if (!name || !email || !password)
            return res.status(400).json({ error: "All fields required" });

        const exists = await User.findOne({ email });
        if (exists)
            return res.status(409).json({ error: "Email already exists" });

        const user = new User({ name, email, password, phone });
        await user.save();

        res.json({ message: "User registered" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

// Login API
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user)
            return res.status(404).json({ error: "User not found" });

        if (user.password !== password)
            return res.status(401).json({ error: "Incorrect password" });

        res.json({ message: "Login successful" });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server error" });
    }
});

// Connect MongoDB & start server
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected");
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch(err => console.error(err));
