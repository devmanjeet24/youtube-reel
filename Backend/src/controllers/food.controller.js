const foodModel = require('../models/food.model.js');
const storageService = require("../services/storage.service.js"); 
const {v4 : uuid} = require("uuid");


const createfood = async (req, res) => {

    try {

        const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());

    const foodItem = await foodModel.create({
        name : req.body.name,
        description : req.body.description,
        video : fileUploadResult.url,
        foodPartner : req.foodpartner._id
    })

    // res.send("hello, nothing is here..........");
    res.status(201).json(
        {
            message : "Food created successfully",
            food : foodItem
        }
    )
        
    } catch (error) {
        res.status(500).json({
            message : error.message
        })
        
    }

    

}


const getFoodItems = async (req, res) => {

    const foodItem = await foodModel.find({})

    res.status(200).json({
        message : "Food items fetched successfully",
        foodItems : foodItem
    })

}

module.exports = {
    createfood,
    getFoodItems
}