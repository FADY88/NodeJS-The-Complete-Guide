const express = require("express");
const path = require("path");

const router = express.Router();

// Define a route for the home page
router.get("/", (req, res, next) => {
  res.sendFile(path.join(__dirname, "..", "views", "home.html"));
});

// Define a route for the users page
router.get("/users", (req, res, next) => {
  res.sendFile(path.join(__dirname, "..", "views", "users.html"));
});

module.exports = router;
