const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");
const MongoDbStore = require("connect-mongodb-session")(session);

// requiring routes
const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");
const authRoutes = require("./routes/auth");

// error handling
const errorController = require("./controllers/error");

// database and models
const mongoose = require("mongoose");
const User = require("./models/user");
const MONGO_URI =
  "mongodb+srv://fadyadel976_db_user:NDW0FSHiiGeFEopW@shop.f6zoero.mongodb.net/shop?appName=Shop";

const app = express();
const sessionStore = new MongoDbStore({
  uri: MONGO_URI,
  collection: "sessions",
});
// parsing request body and make public folder
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded());
// view engine
app.set("view engine", "ejs");
// By default, Express looks for views in a folder named "views" in the root directory.
// but I can change it if I want to.
app.set("views", "views");

// session setup
app.use(
  session({
    secret: "my secret",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
  }),
);

app.use((req, res, next) => {
  if (!req.session.user) {
    return next();
  }
  User.findById(req.session.user._id)
    .then(user => {
      req.user = user;
      next();
    })
    .catch(err => console.log(err));
});

// routes
app.use("/admin", adminRoutes);
app.use(shopRoutes);
app.use(authRoutes);

// 404 page
app.use(errorController.getNotFound);

// database relations

mongoose
  .connect(MONGO_URI)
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
