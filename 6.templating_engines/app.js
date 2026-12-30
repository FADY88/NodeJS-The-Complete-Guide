// const http = require("http");
const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const rootDir = require("./util/path.js");

const expressHbs = require("express-handlebars");
// routes
const adminData = require("./routes/admin");
const shopRoutes = require("./routes/shop");

const app = express();
// middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded());
app.set("view engine", "ejs");

// handlebars doesn't support logic
// this is not a bug, this is a different philosophy to put
// all you logic in the node.js files
// app.engine(
//   "hbs",
//   expressHbs({
//     layoutsDir: "views/layouts/",
//     defaultLayout: "main-layout",
//     extname: "hbs",
//   })
// );
// app.set("view engine", "hbs");

// app.set("view engine", "pug");
// By default, Express looks for views in a folder named "views" in the root directory.
// but I can change it if I want to.
app.set("views", "views");

app.use("/admin", adminData.routes);
app.use(shopRoutes);

// 404 page
app.use((req, res, next) => {
  // res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
  res.status(404).render("404", { pageTitle: "Page Not Found", path: "" });
});

app.listen(3000, () => console.log("Listening on port 3000..."));

// The above app.listen() method is a shortcut for the following code:
// const server = http.createServer(app);
// server.listen(3000, () => console.log("Listening on port 3000..."));
