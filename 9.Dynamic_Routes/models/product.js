const fs = require("fs");
const path = require("path");

const Cart = require("./cart");

const p = path.join(
  path.dirname(require.main.filename),
  "data",
  "products.json"
);

const getProductsFromFile = cb => {
  fs.readFile(p, (err, fileContent) => {
    if (!err) {
      cb(JSON.parse(fileContent));
    } else {
      cb([]);
    }
  });
};

module.exports = class Product {
  constructor(id, title, imageUrl, description, price) {
    this.id = id;
    this.title = title;
    this.imageUrl = imageUrl;
    this.description = description;
    this.price = +price || 0;
  }

  // save() works to save new added products and update old ones
  save() {
    getProductsFromFile(products => {
      if (this.id) {
        const existingProductIndex = products.findIndex(
          prod => prod.id === this.id
        );
        products[existingProductIndex] = this;
      } else {
        this.id = Math.random().toString();
        products.push(this);
      }
      fs.writeFile(p, JSON.stringify(products), err => {
        console.log(err);
      });
    });
  }

  // I can make reading this file synchronous with try-catch block
  static fetchAll(cb) {
    getProductsFromFile(cb);
  }

  static findById(id, cb) {
    getProductsFromFile(products => {
      const product = products.find(p => p.id === id);
      if (product) {
        cb(product);
      } else {
        return;
      }
    });
  }

  static deleteById(id, cb) {
    getProductsFromFile(products => {
      let price;
      const updatedProducts = products.filter(p => {
        if (p.id === id) {
          price = p.price;
        }
        return p.id !== id;
      });
      fs.writeFile(p, JSON.stringify(updatedProducts), err => {
        if (err) {
          console.log(err);
        } else {
          Cart.deleteProduct(id, price);
          cb();
        }
      });
    });
  }
};
