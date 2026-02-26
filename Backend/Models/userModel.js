const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
      firstname:{
            type: String,
            required : true,
            minlength : [3, "First name must be of 3 characters"]
      },
      lastname:{
            type: String,
            minlength : [3, "Last name must be of 3 characters"]
      },
     email: {
        type: String,
        required:true,
        minlength: [3, "Email must be at least of 5 characters"],
        unique : true
     },
     password : {
        type: String,
        required: true,
        select: false
     },
     socketId: {
        type : String
     }
})

module.exports = mongoose.model("user", userSchema);