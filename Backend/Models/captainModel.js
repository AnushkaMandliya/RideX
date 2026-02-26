const mongoose = require("mongoose");

const captainSchema = mongoose.Schema({
    firstname : {
        type: String,
        required: true,
        minlength: [3, "firstname  must be of 3 characters"]
    },
    lastname : {
        type: String,
        minlength: [3, "lastname must be of 3 characters"]
    },
    email: {
        type: String,
        required: true,
        unique: true,
        minlength : [3, "email must be of 3 characters"] 
    },
    password: {
        type: String,
        select : false,
        required : true
    },
    socektId :{
        type: String  
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "inactive"
    },
    location: {
       lat: {
        type: Number
       },
       long: {
        type : Number
       }
    },
    vehicle: {
        color:{
            type: String,
            required: true,
            minlength: [3,"Color must be atleast 3 characters"]
        },
        plate:{
            type: String,
            required: true,
            minlength: [3, "Plate must be atleast 3 characters"]
        },
        capacity:{
            type: Number,
            required: true,
            minlength:[1,"Capacity must be atleast 1"]
        },
        vehicleType: {
            type: String,
            enum:["car","moto", "auto"],
            required: true
        }
    }
    
})
module.exports = mongoose.model("captain", captainSchema);