const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Read POST form data
app.use(express.urlencoded({ extended: true }));

// Serve index.html
app.use(express.static("public"));

// Login API
app.post("/api/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "student" && password === " process.env.LAB_PASSWORD") {
        return res.status(200).send("SUCCESS: Welcome to the lab!");
    }

    return res.status(401).send("FAILED: Invalid credentials.");
});

app.listen(PORT, () => {
    console.log(`Student Login Lab running on port ${PORT}`);
});
