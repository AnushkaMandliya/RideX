const blackListedModel = require("../Models/blackListed");
const jwt = require("jsonwebtoken");
const captainModel = require("../Models/captainModel");
const userModel = require("../Models/userModel");

module.exports.isLoggedIn = async (req,res,next)=>{
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1]; 

    if(!token){
        return res.status(400).json({message : "Unauthorized User"});
    }
    
    const isBlackListed = await blackListedModel.findOne({token: token})

    if(isBlackListed){
        res.status(200).json({message : "Unauthorized User"});
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findOne({email: decoded.email});
        req.user = user
        return next();
    } 
    catch(err){
        res.status(400).send(err.message);
    }

}
module.exports.isCaptainLoggedIn = async(req,res,next)=>{

    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if(!token){
        return res.status(400).json({messgae: "Unauthorized user"});
    }

    const isBlackListed = await blackListedModel.findOne({token});

    if(isBlackListed){
        return res.status.json({message: "Unauthorized user"});
    }

    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        const user = await captainModel.findOne({email: decode.email});
        req.user = user;
        next();
    }
    catch(err){
        res.status(400).send(err.message)
    }
  
}