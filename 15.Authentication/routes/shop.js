const express = require("express");
const router = express.Router();

const shopController = require("../controllers/shop");
const isAuth = require("../middleware/isAuth");

router.get("/", shopController.getIndex);

// will serve for product-list.ejs
router.get("/products", shopController.getProducts);

router.get("/products/:productId", shopController.getProduct);

// protected routers
// the request come here before Shop router
// so I'll specify every route with isAuth
// router.use(isAuth);

router.get("/cart", isAuth, shopController.getCart);

// add to cart request
router.post("/cart", isAuth, shopController.postCart);

router.post("/cart-delete-item", isAuth, shopController.postCartDeleteProduct);

router.get("/orders", isAuth, shopController.getOrders);

router.post("/create-order", isAuth, shopController.postOrder);

// router.get("/checkout", shopController.getCheckout);

module.exports = router;
