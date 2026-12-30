const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");

// requiring routes
const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");

// error handling
const errorController = require("./controllers/error");

// database and models
const mongoose = require("mongoose");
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
  User.findById("69c27508ee7d263273da2827")
    .then(user => {
      console.log(user);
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

mongoose
  .connect(
    "mongodb+srv://fadyadel976_db_user:NDW0FSHiiGeFEopW@shop.f6zoero.mongodb.net/shop?appName=Shop",
  )
  .then(result => {
    User.findOne().then(user => {
      if (!user) {
        const user = new User({
          name: "Fady",
          email: "fady@gmail.com",
          cart: {
            items: [],
          },
        });
        user.save();
      }
    });

    app.listen(3000, () => console.log("Listening at port 3000"));
  })
  .catch(err => {
    console.log(err);
  });
