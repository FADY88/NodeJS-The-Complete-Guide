const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  resetToken: String,
  resetTokenExpiration: Date,
  cart: {
    items: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: { type: Number, required: true },
      },
    ],
  },
});

userSchema.methods.addToCart = function (product) {
  // this here refers to the userSchema itself so will be called on user
  const cartProductIndex = this.cart.items.findIndex(cp => {
    return cp.productId.toString() === product._id.toString();
  });
  const updatedCartItems = [...this.cart.items];

  if (cartProductIndex > -1) {
    updatedCartItems[cartProductIndex].quantity++;
  } else {
    updatedCartItems.push({ productId: product._id, quantity: 1 });
  }

  const updatedCart = {
    items: updatedCartItems,
  };

  this.cart = updatedCart;
  return this.save();
};

userSchema.methods.deleteFromCart = function (productId) {
  const cartProductIndex = this.cart.items.findIndex(cp => {
    return cp.productId.toString() === productId.toString();
  });
  let updatedCartItems = this.cart.items;

  if (cartProductIndex > -1) {
    if (updatedCartItems[cartProductIndex].quantity > 1) {
      updatedCartItems[cartProductIndex].quantity--;
    } else {
      updatedCartItems = updatedCartItems.filter((p, index) => {
        return index !== cartProductIndex;
      });
    }
  } else {
    // needs testing
    return Promise();
  }

  this.cart.items = updatedCartItems;
  return this.save();
};

userSchema.methods.clearCart = function () {
  this.cart.items = [];
  this.save();
};

module.exports = mongoose.model("User", userSchema);
