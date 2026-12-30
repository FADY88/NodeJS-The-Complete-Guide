const db = require("../util/database");

const Cart = require("./cart");

module.exports = class Product {
  constructor(id, title, imageUrl, description, price) {
    this.id = id;
    this.title = title;
    this.imageUrl = imageUrl;
    this.description = description;
    this.price = +price || 0;
  }
  // save or update
  save() {
    if (this.id) {
      // update
      return db.execute(
        "UPDATE products SET title = ?, price = ?, description = ?, imageUrl = ? WHERE (id = ?);",
        [this.title, this.price, this.description, this.imageUrl, this.id]
      );
    } else {
      // insert
      return db.execute(
        "INSERT INTO products (title, price, description, imageUrl) VALUES (?, ?, ?, ?);",
        [this.title, this.price, this.description, this.imageUrl]
      );
    }
  }

  // I can make reading this file synchronous with try-catch block
  static fetchAll() {
    return db.execute("SELECT * FROM products;");
  }

  static findById(id) {
    return db.execute("SELECT * FROM products WHERE products.id = ?;", [id]);
  }

  static deleteById(id) {
    return db.execute("DELETE * FROM products WHERE products.id = ?;", [id]);
  }
};
