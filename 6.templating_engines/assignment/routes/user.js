const express = require("express");

const router = express.Router();

// database simulation
const users = [];

router.get("/", (req, res, next) => {
  res.render("index", {
    pageTitle: "Home",
  });
});

router.post("/create-user", (req, res, next) => {
  const username = req.body.username;
  users.push(username);
  console.log("Username:", users);
  res.redirect("/");
});

router.get("/users", (req, res, next) => {
  res.render("users", {
    pageTitle: "Users List",
    users: users,
  });
});

module.exports = router;
