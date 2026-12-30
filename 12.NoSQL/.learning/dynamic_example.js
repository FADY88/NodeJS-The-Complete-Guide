// Example of dynamic method creation in JavaScript (similar to Sequelize mixins)
// like creating methods like create[modelName]() when use belongTo() or hasMany() in models in Sequelize
class User {
  constructor(name) {
    this.name = name;
  }
}

// Simulate Sequelize's association mixin addition
function addAssociationMethods(sourceModel, targetModelName) {
  // Create method name dynamically: 'create' + singularized target name
  const methodName = "create" + targetModelName; // e.g., 'createProduct'

  // Add the method to the prototype
  sourceModel.prototype[methodName] = function (data) {
    console.log(
      `${this.name} is creating a ${targetModelName} with data:`,
      data
    );
    // In real Sequelize, this would save to DB and set foreign key
    return { ...data, userId: this.name }; // Mock return
  };
}

// Define association (like User.hasMany(Product))
addAssociationMethods(User, "Product");

// Now use it
const user = new User("Alice");
const result = user.createProduct({ title: "Laptop", price: 1000 });
console.log("Result:", result);

// Check if method exists
console.log(
  "Has createProduct?",
  User.prototype.hasOwnProperty("createProduct")
);
