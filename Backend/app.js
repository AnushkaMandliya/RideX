const dotenv = require("dotenv")
dotenv.config()
const express = require("express")
const app = express();
const cors = require("cors");
const userRoutes = require("../Backend/routes/userRoutes")
const cookieParser = require("cookie-parser");
const captainRoutes = require("./routes/captainRoutes");

const connectToDb = require("./config/Connecting")
connectToDb()

app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.use(cors())
app.use(cookieParser());
app.use("/user", userRoutes);
app.use("/captain", captainRoutes);

module.exports = app;