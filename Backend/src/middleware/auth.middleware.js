const foodpartnerModel = require("../models/foodpartner.model.js");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model.js");


const AuthfoodPartner = async (req, res, next) => {

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message : "unauthorized user, please login"
        })
    }


    try {

        const decode = jwt.verify(token, process.env.JWT_SECRET);

        const foodpartner = await foodpartnerModel.findById(decode.id);

        req.foodpartner = foodpartner;
        next();
        
    } catch (error) {
        return res.status(401).json({
            message : "unauthorized user, invalid User"
        });
    }
}


const AuthuserMiddleware = async (req, res, next) => {

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message : "unauthorized user, please login"
        })
    }

    try {
        
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decode.id);
        req.user = user;
        next();

    } catch (error) {
        
    }

}

module.exports = {
    AuthfoodPartner,
    AuthuserMiddleware
}