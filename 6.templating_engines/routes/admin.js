const path = require("path");
const express = require("express");
const rootDir = require("../util/path");

const router = express.Router();

const products = [];

// all routes start with /admin
router.get("/add-product", (req, res, next) => {
  res.render("add-product", {
    pageTitle: "Add Product",
    path: "/admin/add-product",
    // variables for handlebars
    formsCSS: true,
    activeAddProduct: true,
    // variables for handlebars
  });
});

router.post("/add-product", (req, res, next) => {
  products.push({ title: req.body.title });
  res.redirect("/");
});

exports.routes = router;
exports.products = products;
