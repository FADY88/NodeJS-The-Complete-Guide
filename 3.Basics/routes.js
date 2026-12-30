const fs = require("fs");

const requestHandler = (req, res) => {
  const url = req.url;
  const method = req.method;
  if (url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write(
      `<html><head><title>Enter Message</title></head>
          <body>
            <form action='/message' method='POST'>
              <input type='text' name='message'>
              <button type='submit'>Send</button>
            </form>
          </body>
        </html>`
    );
    return res.end();
  }
  if (url === "/message" && req.method === "POST") {
    const body = [];
    req.on("data", chunk => {
      body.push(chunk);
    });
    return req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();
      // const parsedBody = body.join("");
      console.log(parsedBody);
      const message = parsedBody.split("=")[1];
      fs.appendFile("messages.txt", message + "\n", err => {
        if (err) {
          console.error(err);
        }
        res.statusCode = 302;
        res.setHeader("Location", "/");
        return res.end();
      });
    });
  }
  res.setHeader("Content-Type", "text/html");
  res.write("<html>");
  res.write("<head><title>My First Page</title></head>");
  res.write("<body><h1>Hello from my Node.js Server!</h1></body>");
  res.write("</html>");
  res.end();
};

module.exports = requestHandler;

// shortcut for exporting a single item in Node.js
// exports = requestHandler;
