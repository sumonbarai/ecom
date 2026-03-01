const express = require("express");
const router = express.Router();

// health checking
router.get("/health", (req, res) => {
  res.status(200).json({ message: "ok" });
});
