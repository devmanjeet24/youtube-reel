const mongoose = require('mongoose');

const connectDB = () => {
    // mongoose.connect("mongodb://localhost:27017/food-view")
    mongoose.connect("mongodb://127.0.0.1:27017/food-view", {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
        .then(() => {
            console.log("MongoDB connected");
        })
        .catch((err) => {
            console.log("mongoDB connection error");
        })
}

module.exports = connectDB;