const Product = require("../models/product");
const Cart = require("../models/cart");

exports.getProducts = (req, res, next) => {
  return Product.fetchAll()
    .then(([products, schema]) => {
      console.log(products);
      res.render("shop/product-list", {
        prods: products.toReversed(),
        pageTitle: "All Products",
        path: "/products",
      });
    })
    .catch(err => console.log(err));
};

// get details of a product
exports.getProduct = (req, res, next) => {
  const prodId = req.params.productId;
  Product.findById(prodId)
    .then(([products, schema]) => {
      res.render("shop/product-detail", {
        product: products[0],
        pageTitle: `Product: ${products[0].title}`,
        path: `/products`,
      });
    })
    .catch(err => console.log(err));
};

exports.getIndex = (req, res, next) => {
  Product.fetchAll()
    .then(([products, schema]) => {
      console.log(products);
      res.render("shop/index", {
        prods: products.toReversed(),
        pageTitle: "Shop",
        path: "/",
      });
    })
    .catch(err => console.log(err));
};

// 🟦fetchAll() needs to be edited with Cart model
exports.getCart = (req, res, next) => {
  Cart.getCart(cart => {
    Product.fetchAll(products => {
      const cartProducts = [];
      for (let product of products) {
        const cartProduct = cart.products.find(prod => prod.id === product.id);
        if (cartProduct) {
          cartProducts.push({ productData: product, qty: cartProduct.qty });
        }
      }
      res.render("shop/cart", {
        pageTitle: "Your Cart",
        path: "/cart",
        products: cartProducts,
      });
    });
  });
};

// edit findById() with Cart model
exports.postCart = (req, res, next) => {
  const prodId = req.body.productId;
  Product.findById(prodId, product => {
    Cart.addProduct(prodId, product.price);
    res.redirect("/cart");
  });
};

// edit findById() with Cart model
exports.postCartDeleteProduct = (req, res, next) => {
  const prodId = req.body.productId;
  Product.findById(prodId, product => {
    Cart.deleteProduct(prodId, product.price);
    res.redirect("/cart");
  });
};

exports.getOrders = (req, res, next) => {
  res.render("shop/orders", {
    pageTitle: "Your Orders",
    path: "/orders",
  });
};

exports.getCheckout = (req, res, next) => {
  res.render("shop/checkout", {
    pageTitle: "Checkout",
    path: "/checkout",
  });
};
