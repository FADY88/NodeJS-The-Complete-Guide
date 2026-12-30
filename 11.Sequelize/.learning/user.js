const lib = require("./lib");

class MyClass {
  constructor() {
    this.value = 42;
  }
}

lib.addFunctionToClass(MyClass, "Test");

const myInstance = new MyClass();
myInstance.createTest(); // This should log: "Function createTest called"
