const jwt = require("jsonwebtoken");
const tokenGenerate = (user)=>{
    return jwt.sign({email: user.email, id: user._id}, process.env.JWT_SECRET, {expiresIn: "24h"})
}

module.exports.tokenGenerate = tokenGenerate;