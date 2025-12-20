const express = require('express');
const authcontroller = require('../controllers/auth.controller.js');
const router = express.Router();

router.post('/user/register', authcontroller.registeruser);
router .post('/user/login', authcontroller.loginuser);

module.exports = router;