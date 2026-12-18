
const express = require("express");
const multer = require("multer");

const app = express();

app.use(express.static("public"));

// Multer storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + Math.random().toString(36).slice(2) + "-" + file.originalname);
    }
});

// Initialize Multer
const upload = multer({ storage: storage });

// Single file upload
app.post("/single", upload.single("myFile"), (req, res) => {
    res.send("Single file uploaded successfully!");
});

// Multiple file upload
app.post("/multiple", upload.array("myFiles", 5), (req, res) => {
    console.log(req.files);
    res.send("Multiple files uploaded successfully!");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
