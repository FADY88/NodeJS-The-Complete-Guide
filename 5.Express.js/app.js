// const http = require("http");
const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");

const rootDir = require("./util/path.js");
// routes
const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");

const app = express();
// middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded());

app.use("/admin", adminRoutes);
app.use(shopRoutes);

// 404 page
app.use((req, res, next) => {
  // res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
  res.status(404).sendFile(path.join(rootDir, "views", "404.html"));
});

app.listen(3000, () => console.log("Listening on port 3000..."));

// The above app.listen() method is a shortcut for the following code:
// const server = http.createServer(app);
// server.listen(3000, () => console.log("Listening on port 3000..."));
