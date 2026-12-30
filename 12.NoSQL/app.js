const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");

// requiring routes
const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");

// error handling
const errorController = require("./controllers/error");

// database and models
const mongoConnect = require("./util/database").mongoConnect;
const User = require("./models/user");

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
  User.findById("697aa4d8e87cbc72dd822ba9")
    .then(user => {
      req.user = new User(user.name, user.email, user.cart, user._id);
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

mongoConnect(() => {
  app.listen(3000, console.log("Listening at port 3000"));
});
