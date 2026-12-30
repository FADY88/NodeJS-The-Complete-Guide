function addFunctionToClass(libClass, Name) {
  const functionName = "create" + Name;
  libClass.prototype[functionName] = function () {
    console.log("Function " + functionName + "() called");
  };
}

module.exports = { addFunctionToClass };
