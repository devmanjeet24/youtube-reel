const userModel = require("../models/user.model.js");
const foodpartnerModel = require("../models/foodpartner.model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const registeruser = async (req, res) => {

    const {fullName, email, password} = req.body;

    const IsUserAlredyExists = await userModel.findOne({email});

    if(IsUserAlredyExists){
        return res.status(400).json({
            message : "User already exits"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password : hashedPassword
    })

    const token = jwt.sign({
        id : user._id,

    }, process.env.JWT_SECRET);

    res.cookie("token", token)

    res.status(201).json({
        message : "User created successfully",
        user: {
            _id : user._id,
            fullName : user.fullName,
            email : user.email
        }
    })

}
const loginuser = async (req, res) => {
 
    const {email, password} = req.body;

    const user = await userModel.findOne({email});

    if(!user){
        return res.status(401).json({
            message : "Invalid email or password"
        })
    }

    const Ispasswordvalid = await bcrypt.compare(password, user.password);

    if(!Ispasswordvalid){
        return res.status(401).json({
            message : "Invalid email or password"
        });
    }

    const token = jwt.sign({
        id : user._id,
    }, process.env.JWT_SECRET);

    res.cookie("token", token)

    res.status(200).json({
        message : "User logged in successfully",
        user: {
            _id : user._id,
            fullName : user.fullName,
            email : user.email
        }
    })

}
const logoutuser = async (req, res) => {
    res.clearCookie("token");
    res.status(200).json({
      message : "User Logged out Successfully"
    });
}

const registerFoodpartner = async (req, res) => {
    const {name, email, password} = req.body;

    const IsUserAlredyExists = await foodpartnerModel.findOne({email});

    if(IsUserAlredyExists){
        return res.status(400).json({
            message : "Hey Partne! you are already exits"
        })
    }

    const hashedpassword = await bcrypt.hash(password, 10);

    const foodpartner = await foodpartnerModel.create({
        name,
        email,
        password : hashedpassword
    })

    const token = jwt.sign({
        id : foodpartner._id,
       }, process.env.JWT_SECRET);

    res.cookie("token", token)

    res.status(201).json({
        message : "Food partner created successfully",
        foodpartner: {
            _id : foodpartner._id,
            name : foodpartner.name,
            email : foodpartner.email
        }
    })
}

const loginFoodpartner = async (req, res) => {
 
    const {email, password} = req.body;

    const foodpartner = await foodpartnerModel.findOne({email});

    if(!foodpartner){
        res.status(401).json({
            message : "Invalid email or password"
        })
    }

    const Ispasswordvalid = await bcrypt.compare(password, foodpartner.password);

    if(!Ispasswordvalid){
        return res.status(401).json({
            message : "Invalid email or password"
        });
    }

    const token = jwt.sign({
        id : foodpartner._id,
    }, process.env.JWT_SECRET);

    res.cookie("token", token)

    res.status(200).json({
        message : "Food partner logged in successfully",
        foodpartner: {
            _id : foodpartner._id,
            name : foodpartner.name,
            email : foodpartner.email
        }
    })
}

const logoutpartner = async (req, res) => {
    res.clearCookie("token");
    res.status(200).json({
        message : "Food partner Logged out Successfully"
    })
}

module.exports = {
    registeruser,
    loginuser,
    logoutuser,
    registerFoodpartner,
    loginFoodpartner,
    logoutpartner
}