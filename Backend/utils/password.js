const bcrypt = require("bcrypt");

module.exports.hashPassword = (password)=>{
    return bcrypt.hash(password, 10);
}
module.exports.comparePassword = (password, secondPassword)=>{
    return bcrypt.compare(password, secondPassword)
}