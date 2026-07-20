require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("College Management API Running...");
});

// Students Route
app.get("/students", (req, res) => {
    res.json([
        {
            id: 1,
            name: "Sai",
            email: "sai@gmail.com",
            course: "CSE"
        },
        {
            id: 2,
            name: "Rahul",
            email: "rahul@gmail.com",
            course: "ECE"
        }
    ]);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
app.use("/students", require("./routes/studentRoutes"));