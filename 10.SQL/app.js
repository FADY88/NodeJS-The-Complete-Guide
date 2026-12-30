const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");

// routes
const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");

const errorController = require("./controllers/error");
const db = require("./util/database");

const app = express();
// middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded());
app.set("view engine", "ejs");
// By default, Express looks for views in a folder named "views" in the root directory.
// but I can change it if I want to.
app.set("views", "views");

app.use("/admin", adminRoutes);
app.use(shopRoutes);

// 404 page
app.use(errorController.getNotFound);

app.listen(3000, () => console.log("Listening on port 3000..."));
