const fs = require("fs");
const path = require("path");

const p = path.join(path.dirname(require.main.filename), "data", "carts.json");

const getProductsFromFile = cb => {
  fs.readFile(p, (err, fileContent) => {
    if (!err) {
      cb(JSON.parse(fileContent));
    } else {
      cb([]);
    }
  });
};

module.exports = class Cart {
  // product in cart =
  //  {
  //    products: [{id: "123", quantity: number}],
  //   totalPrice: number
  //  }

  static addProduct(id, price) {
    // fetch the previous cart
    fs.readFile(p, (err, fileContent) => {
      let cart = { products: [], totalPrice: 0 };
      if (!err) {
        cart = JSON.parse(fileContent);
      }
      // analyze the cart => find existing product
      const index = cart.products.findIndex(prod => prod.id === id);
      // add new product, increase quantity
      if (index === -1) {
        cart.products.push({ id, qty: 1 });
      } else {
        cart.products[index].qty++;
      }
      cart.totalPrice += +price;
      // save new cart back to its json file
      fs.writeFile(p, JSON.stringify(cart), err => {
        console.log(err);
      });
    });
  }

  static deleteProduct(id, price) {
    // fetch the previous cart
    fs.readFile(p, (err, fileContent) => {
      if (err) {
        return;
      }
      const cart = JSON.parse(fileContent);
      // analyze the cart => find existing product
      const index = cart.products.findIndex(prod => prod.id === id);
      // delete product, decrease quantity
      if (index !== -1) {
        cart.totalPrice -= +price * cart.products[index].qty;
        cart.products[index].qty--;
        cart.products = cart.products.filter(p => p.qty !== 0);
      }
      // save new cart back to its json file
      fs.writeFile(p, JSON.stringify(cart), err => {
        console.log(err);
      });
    });
  }

  static getCart(cb) {
    fs.readFile(p, (err, fileContent) => {
      const cart = JSON.parse(fileContent);
      if (err) {
        cb(null);
      } else {
        cb(cart);
      }
    });
  }
};
