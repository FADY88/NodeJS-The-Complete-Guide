const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");

// requiring routes
const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");

// error handling
const errorController = require("./controllers/error");

// database and models
const sequelize = require("./util/database");
const Product = require("./models/product");
const User = require("./models/user");
const Cart = require("./models/cart");
const CartItem = require("./models/cart-item");
const Order = require("./models/order");
const OrderItem = require("./models/order-item");

const app = express();
// parsing request body and make public folder
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded());
// view engine
app.set("view engine", "ejs");
// By default, Express looks for views in a folder named "views" in the root directory.
// but I can change it if I want to.
app.set("views", "views");

// put user in req object
app.use((req, res, next) => {
  User.findByPk(1)
    .then(user => {
      req.user = user;
      next();
    })
    .catch(err => console.log(err));
});

// routes
app.use("/admin", adminRoutes);
app.use(shopRoutes);

// 404 page
app.use(errorController.getNotFound);

// database relations
User.hasMany(Product);
Product.belongsTo(User, { constraints: true, onDelete: "CASCADE" });

User.hasOne(Cart);
Cart.belongsTo(User);

Cart.belongsToMany(Product, { through: CartItem });
Product.belongsToMany(Cart, { through: CartItem });

Order.belongsTo(User);
User.hasMany(Order);

Order.belongsToMany(Product, { through: OrderItem });
Product.belongsToMany(Order, { through: OrderItem });
// syncing defined models to tables in the database
// start listening for requests
sequelize
  // .sync({ force: true }) // this to force dropping tables
  .sync()
  .then(result => {
    return User.findByPk(1);
  })
  .then(user => {
    if (!user) {
      User.create({ name: "Fady", email: "fady@gmail.com" });
    }
    return user;
  })
  .then(user => {
    return user.getCart().then(cart => {
      if (!cart) {
        return user.createCart();
      }
      return cart;
    });
  })
  .then(() => {
    app.listen(3000, () => console.log("Listening on port 3000..."));
  })
  .catch(err => {
    console.log(err);
  });
