const Product = require("../models/product");

exports.getAddProduct = (req, res, next) => {
  res.render("admin/add-product", {
    pageTitle: "Add Product",
    path: "/admin/add-product",
  });
};

exports.postAddProduct = (req, res, next) => {
  const { title, imageUrl, description: desc, price } = req.body;
  const product = new Product(title, imageUrl, desc, price);
  product.save();
  res.redirect("/");
};

exports.getProducts = (req, res, next) => {
  Product.fetchAll(products => {
    console.log(products);
    res.render("admin/products", {
      prods: products.toReversed(),
      pageTitle: "Admin Products",
      path: "/admin/products",
    });
  });
};
