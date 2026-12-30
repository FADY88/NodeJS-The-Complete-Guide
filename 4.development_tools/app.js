const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");
  if (req.url === "/") {
    res.write(
      `<html><head><title>Enter Message</title></head>
      <body>
        <h1>Hello to first Node.js Assignment</h1>
        <form action='/create-user' method='POST'>
          <input type='text' name='username'>
          <button type='submit'>Create User</button>
        </form>
      </body>
    </html>`
    );
    return res.end();
  }
  if (req.url === "/users") {
    return fs.readFile("users.txt", "utf8", (err, data) => {
      // encode using 'utf8' to get string instead of buffer
      // you can also use data.toString() if you don't use 'utf8'
      if (err) {
        console.error(err);
        res.statusCode = 500;
        res.write("<h1>Internal Server Error</h1>");
        return res.end();
      }
      const users = data.split("\n").filter(user => user.trim() !== "");
      res.write(`
        <html><head><title>Users</title></head>
          <body>
            <h1>List of Users</h1>
            <ul>
              ${users.map(user => `<li>${user}</li>`).join("")}
            </ul>
            <a href="/">Go Back</a>
          </body>
        </html>
      `);
      res.end();
    });
  }
  if (req.url === "/create-user" && req.method === "POST") {
    const users = [];
    req.on("data", chunk => {
      users.push(chunk);
    });
    return req.on("end", () => {
      const username = users.join("").split("=")[1];
      if (!username) {
        res.statusCode = 400;
        res.write(
          `<h1>Bad Request: Username cannot be empty</h1>
          <a href="/">Go Back</a>`
        );
        return res.end();
      }
      fs.appendFile("users.txt", username + "\n", err => {
        if (err) {
          console.error(err);
          res.statusCode = 500;
          res.write("<h1>Internal Server Error</h1>");
          return res.end();
        }
        console.log(username + ": saved to users.txt");
        res.statusCode = 302;
        res.setHeader("Location", "/users");
        return res.end();
      });
    });
  }
  res.statusCode = 404;
  res.write(
    `<html>
      <head><title>Not Found</title></head>
      <body>
        <h1>Page Not Found</h1>
        <a href="/">Go Back</a>
      </body>
    </html>`
  );
  res.end();
});

server.listen(3000, () => console.log("Listening on port 3000..."));
