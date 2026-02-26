const captainModel = require("../Models/captainModel");

module.exports.captainCreate = async ({firstname, lastname, email, password, color, plate, capacity, vehicleType})=>{

    if(!firstname || !email || !password || !color || !plate || !capacity || !vehicleType){
        throw new Error("All Fields are required");
    }

    const captain  = await captainModel.create({
        firstname,
        lastname,
        email,
        password,
        vehicle:{
            color,
            plate,
            capacity,
            vehicleType
        }
    })
    return captain;
       
} 