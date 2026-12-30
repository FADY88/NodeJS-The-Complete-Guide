const Sequelize = require("sequelize");

const sequelize = new Sequelize("node-complete", "root", "Fady2018", {
  dialect: "mysql",
  host: "localhost",
});

module.exports = sequelize;
