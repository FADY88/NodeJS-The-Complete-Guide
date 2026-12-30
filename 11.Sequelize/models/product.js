const Sequelize = require("sequelize");
// Sequelize for data types
const sequelize = require("../util/database");
// sequelize for database pool of connections
const Product = sequelize.define("product", {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  title: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  price: {
    type: Sequelize.DOUBLE,
    allowNull: false,
  },
  imageUrl: Sequelize.STRING,
  description: Sequelize.STRING,
});

module.exports = Product;
