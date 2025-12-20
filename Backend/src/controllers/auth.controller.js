const userModel = require("../models/user.model.js");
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

module.exports = {
    registeruser,
    loginuser
}