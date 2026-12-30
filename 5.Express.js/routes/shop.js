const path = require("path");

const express = require("express");

const rootDir = require("../util/path");

const router = express.Router();

router.get("/", (req, res, next) => {
  // This won't work because Express’s sendFile does not allow directory traversal (i.e., "../" paths) for security reasons.
  // Even though you tried to go one level up (../), Express forbids that by default when root is set.
  // res.sendFile("../views/shop.html", { root: __dirname });

  // Correct way to construct the absolute path but not secure or recommended
  // let path = __dirname.split("routes")[0] + "views/shop.html";

  // The best practice is to use path.join to construct the path
  res.sendFile(path.join(rootDir, "views", "shop.html"));
});

module.exports = router;
