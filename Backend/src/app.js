const express = require('express');
const cookieparser = require('cookie-parser'); 
const { userAgent } = require('next/server');
const authRoutes = require("./routes/auth.routes.js");


const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running...");
})

app.use("/api/auth", authRoutes);

module.exports = app;


// 35minutes 