const express = require("express");
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const crypto = require("crypto")

const authRouter = express.Router() // app.js ka elawa agr ap ko APIs create krne ha, to app ko router ka use krna parhta ha

authRouter.post("/register",async (req,res)=>{
    const {name, email, password} = req.body

    const isUserAlreadyExist = await userModel.findOne({email})

    if(isUserAlreadyExist){
        return res.status(409).json({ 
            message: "User already exist with this email address"
        })
    }


    const hash = crypto.createHash("md5").update(password).digest("hex")


    const user = await userModel.create({
        name, email, password: hash
    })
  
    // token create krne ka lia user data and JWT_SECRET ki need hoti ha 
    const token = jwt.sign(
        {
            id: user._id,
            
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h" // token ki expiry time 1 hour ka set kr di ha
        }
    )

// ab jab bhi user dobara server pr request kre ga to, to is request ka sath token bhi jahe ga, to is ka lia hm     
// ab jab bhi token create ho ga, to isko hm set kr dhn gyn cookies ka andr.Is ka lia hme aik package ki need hoti ha cookie-parser

    res.cookie("jwt_token", token) // ab token client side ma cookie-storage ka andr save ho jahe ga


    res.status(201).json({
        message: "User created successfully",
        user,
        token // is token ka andr user ka wo data hota ha, jo app token create krte waqt behjte ho 
    })
})


//  /api/auth/get-user
authRouter.get("/get-user",async (req,res)=>{
    console.log(req.cookies.jwt_token) // ab ap ka server cookie-storage ma data read kr skhata ha

    const token = req.cookies.jwt_token;

    const decoded = jwt.verify(token, process.env.JWT_SECRET) // it verify token ka ya hamre server na create kia tha ka nai
    // agr token theek nikla to wo user ka data mil jahe ga jis user-data sa hm na token create kia tha is user ka
    console.log(decoded)

    const user =await userModel.findById(decoded.id)

    res.status(200).json({
        message: "Get user route hit successfully",
        name : user.name,
        email: user.email
    })
})



// api/auth/login
// is ma jo callback function ha, ya kab execute ho ga jab /login api hit ho gye, isko hm Controller bhi bolte hn
authRouter.post("/login",async (req,res)=>{
    const {email, password} = req.body;
    // agr ya email and password correct hoe to user ko aik new token create kr ka da dena ha.

    const user = await userModel.findOne({email})
    if(!user){
        return res.status(404).json({
            message: "User not fnoud with this email address"
        })
    }

    const isPasswordMatched = user.password === crypto.createHash("md5").update(password).digest("hex");
    if(!isPasswordMatched){
        return res.status(401).json({
            message: "Invalid Password"
        })
    }

    const token = jwt.sign(
        {
            id: user._id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    )

    res.cookie("jwt_token", token)

    res.status(200).json({
        message: "User logged In",
        user
    })

})

module.exports = authRouter; 