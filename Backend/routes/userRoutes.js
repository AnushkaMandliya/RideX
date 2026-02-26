const express = require("express");
const router = express.Router();
const  { body } = require("express-validator")
const {registeredUser, loginUser, userProfile, logoutUser} = require("../controllers/authControllers")
const {isLoggedIn} = require("../Middleware/isLoggedin");

router.post("/register",[
    body("firstname").isLength({min: 3}).withMessage("Firstname must be of atleast 3 characters"),
    body("email").isEmail().isLength({min: 3}).withMessage("Email must be of atleast 3 characters"),
    body("password").isLength({min: 8}).withMessage("Password must be of atleast 8 characters")] ,
     registeredUser);

router.post("/login",[
    body("email").isEmail().isLength({min: 3}).withMessage("Email must be of atleast 3 characters"),
    body("password").isLength({min: 8}).withMessage("Password must be of atleast 8 characters")], 
    loginUser);
router.get("/profile",isLoggedIn, userProfile)    
router.get("/logout",isLoggedIn, logoutUser);

module.exports = router;