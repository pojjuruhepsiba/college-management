const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.json([
        {
            id: 1,
            name: "Sai",
            course: "CSE"
        },
        {
            id: 2,
            name: "Rahul",
            course: "ECE"
        }
    ]);
});

module.exports = router;