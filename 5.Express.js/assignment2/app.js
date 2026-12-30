const express = require("express");
const path = require("path");

const router = require("./router/index.js");
const app = express();

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));

app.use("/", router);

// Start the server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
