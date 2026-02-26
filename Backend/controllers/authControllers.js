const userModel = require("../Models/userModel");
const { validationResult } = require("express-validator");
const {hashPassword, comparePassword} = require("../utils/password");
const {tokenGenerate} = require("../utils/generatedToken");
const {userCreate} = require("../Services/createUser");
const blackListedModel = require("../Models/blackListed");

 
module.exports.registeredUser = async (req,res)=>{
    try{
        const errors = validationResult(req);
        if(!errors.isEmpty()){ 
            return res.status(400).json({errors: errors.array()})
        }

        const {firstname, lastname, email, password} = req.body;
        const userPresent = await userModel.findOne({email});
        if(userPresent){
            res.status(400).json({message: "User already exits"});
        }
        const hash = await hashPassword(password);
       
        const userCreated = await userCreate({
            firstname,
            lastname,
            email,
            password: hash
        })
        const token = tokenGenerate(userCreated);
        res.cookie("token", token);
        res.status(201).json({token, userCreated});
    }
    catch(err){
        return res.status(200).send(err.message);
    }
    
}
module.exports.loginUser = async(req,res)=>{
    try{
        const errors = validationResult(req);
        if(!errors.isEmpty()){ 
            return res.status(400).json({errors: errors.array()})
        }
        const {email, password}= req.body
        const user = await userModel.findOne({email}).select("+password");

        if(!user){
           return res.status(400).json({message: "Invalid email or password"});
        }

        const result = await comparePassword(password, user.password);
        if(result){
            const token = tokenGenerate(user);

            res.cookie("token", token);
            return res.status(201).json({token, user});          
        }
        else{
           return res.status(401).json({message: "Invalid email or password"});
        }
    }
    catch(err){
       return res.status(400).send(err.message);
    }
}
module.exports.userProfile = async(req,res)=>{
     res.status(200).json(req.user);
}
module.exports.logoutUser = async(req,res)=>{

    res.clearCookie("token");

    const token = req.cookies.token || req.headers.authorization?.split('')[1]
    await blackListedModel.create({token})

    res.status(200).json({message: "User logged out"});
}