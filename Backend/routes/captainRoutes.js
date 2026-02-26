const express = require("express");
const router = express.Router();
const {body}= require("express-validator");
const {isCaptainLoggedIn} = require("../Middleware/isLoggedin");
const {registerCaptain, loginCaptain, profileCaptain,logoutCaptain}= require("../controllers/captainController");

router.post("/register",[
    body("firstname").isLength({min:3}).withMessage("Firstname must be atleast 3 characters"),
    body("password").isLength({min:8}).withMessage("Password must be atleast 8 characters"),
    body("email").isEmail().isLength({min:3}).withMessage("Invalid email"),
    body("vehicle.color").isLength({min:3}).withMessage("Color must be atleast 3 characters"),
    body("vehicle.plate").isLength({min:3}).withMessage("Plate must be atleast 3 characters"),
    body("vehicle.capacity").isLength({min:1}).withMessage("Capacity must be atleast 1"),
    body("vehicle.vehicleType").isIn(["car","bicycle", "auto"]).withMessage("Invalid Type"),

] , registerCaptain);

router.post("/login", [
    body("email").isEmail().isLength({min:3}).withMessage("Invalid email"),
    body("password").isLength({min: 3}).withMessage("Password must be atleast 8 characters")
], loginCaptain)

router.get("/profile",isCaptainLoggedIn, profileCaptain);
router.get("/logout",isCaptainLoggedIn, logoutCaptain);


module.exports = router;