const express = require("express");
const bcrypt = require("bcryptjs");
const { check, body } = require("express-validator/check");
const User = require("../models/user.js");

const router = express.Router();

const authController = require("../controllers/auth.js");

router.get("/login", authController.getLogin);

router.get("/signup", authController.getSignup);

router.post(
  "/login",
  [
    body("email", "Please enter a valid email.")
      .isEmail()
      .normalizeEmail()
      .custom((value, { req }) => {
        return User.findOne({ email: value }).then(userDoc => {
          if (!userDoc) {
            return Promise.reject("User doesn't exist.");
          }
          req.userDoc = userDoc;
        });
      }),
    body("password", "Password has to be valid.")
      .isLength({ min: 5 })
      .isAlphanumeric()
      .trim()
      .custom((value, { req }) => {
        if (!req.userDoc) {
          return true;
        }
        return bcrypt.compare(value, req.userDoc.password).then(doMatch => {
          if (!doMatch) {
            return Promise.reject("incorrect password.");
          }
        });
      }),
    ,
  ],
  authController.postLogin,
);

router.post(
  "/signup",
  [
    check("email")
      .isEmail()
      .withMessage("Please enter a valid email.")
      .normalizeEmail()
      .custom((value, { req }) => {
        // if (value === "test@test.com") {
        //   throw new Error("This email address is forbidden.");
        // }
        // return true;
        return User.findOne({ email: value }).then(userDoc => {
          if (userDoc) {
            return Promise.reject("Email already exists!");
          }
        });
      }),
    // just check in the body for field called 'password'
    body(
      "password",
      "Please enter a password with only numbers and text and at least 5 characters.",
    )
      .isLength({ min: 5 })
      .isAlphanumeric()
      .trim(),

    check("confirmPassword")
      .trim()
      .custom((value, { req }) => {
        if (value !== req.body.password) {
          throw new Error("Passwords have to match!");
        }
        return true;
      }),
  ],
  authController.postSignup,
);

router.post("/logout", authController.postLogout);

router.get("/reset", authController.getReset);

router.post("/reset", authController.postReset);

router.get("/reset/:token", authController.getNewPassword);

router.post("/new-password", authController.postNewPassword);

module.exports = router;
