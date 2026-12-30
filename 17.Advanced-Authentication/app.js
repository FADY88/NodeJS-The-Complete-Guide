const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");
const MongoDbStore = require("connect-mongodb-session")(session);
const csrf = require("csurf");
const flash = require("connect-flash");
require("dotenv").config();

// requiring routes
const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");
const authRoutes = require("./routes/auth");

// error handling
const errorController = require("./controllers/error");

// database and models
const mongoose = require("mongoose");
const User = require("./models/user");
const MONGO_URI = process.env.MONGO_URI;
const MONGO_URI_2 = process.env.MONGO_URI_2;

const app = express();
const sessionStore = new MongoDbStore({
  uri: MONGO_URI_2,
  collection: "sessions",
});

const csrfProtection = csrf();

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

app.use(csrfProtection);
app.use(flash());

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

app.use((req, res, next) => {
  res.locals.isAuthenticated = req.session.isLoggedIn;
  res.locals.csrfToken = req.csrfToken();
  next();
});

// routes
app.use("/admin", adminRoutes);
app.use(shopRoutes);
app.use(authRoutes);

// 404 page
app.use(errorController.getNotFound);

// database relations
mongoose
  .connect(MONGO_URI_2)
  .then(result => {
    app.listen(process.env.PORT || 3000, () =>
      console.log("Listening at port 3000"),
    );
  })
  .catch(err => {
    console.log(err);
  });
