const captainModel = require("../Models/captainModel");
const {tokenGenerate} = require("../utils/generatedToken");
const {hashPassword, comparePassword}= require("../utils/password");
const {captainCreate} = require("../Services/createCaptain");
const {validationResult}= require("express-validator");
const blackListedModel = require("../Models/blackListed");

module.exports.registerCaptain = async (req,res)=>{

  try{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        res.status(400).json({errors: errors.array()});
    }

    const {firstname, lastname, email, password, vehicle} = req.body;

    const captainPresent = await captainModel.findOne({email});

    if(captainPresent){
        return res.status(400).json({message: "Captain already exits"});
    }
    const hash = await hashPassword(password);
    const captainCreated = await captainCreate({
        firstname,
        lastname,
        email,
        password:hash,
        color: vehicle.color,
        plate: vehicle.plate,
        capacity: vehicle.capacity,
        vehicleType: vehicle.vehicleType

    })
    
    const token = await tokenGenerate(captainCreated);
    res.cookie("token", token);
    res.status(200).json({token, captainCreated});
  }
  catch(err){
    return res.status(400).send(err.message);
  }
}
module.exports.loginCaptain = async(req,res)=>{

  try{
    const errors =  validationResult(req);
    if(!errors.isEmpty()){
      return res.status(400).json({errors : errors.array()});
    }
  
    const {email, password}= req.body
  
     const captainAccount = await captainModel.findOne({email}).select("+password");
     if(!captainAccount){
       return res.status(400).json({message: "You have to register first"});
     }

     const result = await comparePassword(password, captainAccount.password);
  
     if(result){
      const token = await tokenGenerate(captainAccount);
      res.cookie("token", token);
      res.status(200).json({token, captainAccount});
     }

     else{
       return res.status(200).json({message: "Invalid email or password"});
     }

  }
  catch(err){
    res.status(400).send(err.message);
  }

 
}
module.exports.profileCaptain = async(req,res)=>{
     res.status(200).json(req.user)
}
module.exports.logoutCaptain = async(req,res)=>{

  res.clearCookie("token");

  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
  await blackListedModel.create({token});

  res.status(200).json({message: "Captain Logout Successfully"})
}