const mongoose = require("mongoose");

const blackListedSchema = mongoose.Schema({
    token : {
        type: String,
        required : true,
        unique: true
    },
    createdAt : {
        type: Date,
        default: Date.now,
        expires: 86400 //24 hours in seconds ttl(time to leave)
    }
})
module.exports = mongoose.model("blackListed", blackListedSchema);