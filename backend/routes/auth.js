const express  = require('express')
const mongoose = require('mongoose')
const User = require('../models/User')
const bcrypt = require("bcryptjs");
const { Schema } = mongoose;
const { body, validationResult } = require('express-validator');
const router = express.Router()
var jwt = require('jsonwebtoken');
let user = require('../models/User');
var fetchuser = require("../middleware/fetchuser")

JWT_SECRET = "IamHappy"


// Route 1 
router.post('/createuser',[
    body('name', 'Enter a Valid Name').isLength({min:3}),
    body('email', 'Enter a Valid Email').isEmail(),
    body('password', 'Password Length Should be 5 Digits or Above').isLength({min:5})
    ], async (req, res)=>{
    
    let notExist = false

    const error = validationResult(req);
    
    if (!error.isEmpty()) {
    return res.status(400).json({error: error.array() });
    }


    try{
    user = await User.findOne({email: req.body.email})
    if(user){
        notExist = false
        return res.status(400).json({error: "Sorry a User With this already exsit"})
    }
    let salt = await bcrypt.genSalt(10)
    secPass = await bcrypt.hash(req.body.password, salt)
    user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: secPass
    })

    const data={
        user:{
            id: user.id
        }
    }
    const authtoken = jwt.sign(data, JWT_SECRET)
    notExist = true
    // console.log(authtoken)
    res.json({notExist, authtoken})
    // res.json(user)

    }catch(err){
        console.error(err.message)
        res.status(500).send("some error occured")
    }
})

// Route 2
router.post('/login',[
    body('email', 'Enter a Valid Email').isEmail(),
    body('password', 'Password Cannot be Blank.').exists()
    ], async (req, res)=>{

    let success = false

    const error = validationResult(req);

    if (!error.isEmpty()) {
    return res.status(400).json({error: error.array() });
    }

    const {email, password} = req.body;

    try{
    let user = await User.findOne({email})
    if(!user){
        success = false
        return res.status(400).json({error: "Try To Login With Correct Details"})
    }

    const comparepass = await bcrypt.compare(password, user.password)
    if(!comparepass){
        success = false
        return res.status(400).json({error: "Try To Login With Correct Details"})
    }
    const data={
        user:{
            id: user.id
        }
    }
    const authtoken = jwt.sign(data, JWT_SECRET)
    success = true
    res.json({success, authtoken})

    }catch(err){
        console.error(err.message)
        res.status(500).send("some error occured")
    }
})
  


// Route 3
router.post('/getuser', fetchuser, async (req, res)=>{

    try{
    let userId = req.user.id;
    const user = await User.findById(userId).select("-password")
    res.send(user)
    }catch(err){
        console.error(err.message)
        res.status(500).send("some error occured")
    }
})

module.exports = router