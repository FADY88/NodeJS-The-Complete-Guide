const express = require("express");
const app = express();

// app.use("/", (req, res, next) => {
//   console.log("1 - Request URL:", req.url);
//   next();
// });
// app.use("/", (req, res, next) => {
//   console.log("2 - Request Method:", req.method);
//   res.send("<h1>Welcome to the Home Page!</h1>");
// });

app.use("/users", (req, res, next) => {
  res.send("<h1>User List</h1>");
});

app.use("/", (req, res, next) => {
  res.send("<h1>Welcome to the Home Page!</h1>");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
