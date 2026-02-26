const userModel = require("../Models/userModel");

module.exports.userCreate = async ({firstname, lastname, email, password})=>{
       if(!firstname|| !email || !password){
            throw new Error("All Fields are require");
        }
        const user = await userModel.create({
            firstname,
            lastname,
            email,
            password
        })
        return user;
}