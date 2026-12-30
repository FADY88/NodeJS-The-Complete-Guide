const express = require("express");
const bodyParser = require("body-parser");

// routes imports
const userRoute = require("./routes/user");

// middleware
const app = express();
app.use(bodyParser.urlencoded());
app.use(express.static("public"));
app.set("view engine", "pug");
// app.set("view engine", "ejs");
app.set("views", "views");

// routes
app.use(userRoute);

app.use((req, res, next) => {
  res.status(404).render("404", { pageTitle: "Page Not Found" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
