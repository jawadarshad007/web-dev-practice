const express = require("express");
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")

const authRouter = express.Router() // app.js ka elawa agr ap ko APIs create krne ha, to app ko router ka use krna parhta ha

authRouter.post("/register",async (req,res)=>{
    const {name, email, password} = req.body

    const isUserAlreadyExist = await userModel.findOne({email})

    if(isUserAlreadyExist){
        return res.status(409).json({ 
            message: "User already exist with this email address"
        })
    }

    const user = await userModel.create({
        name, email, password
    })

    // token create krne ka lia user data and JWT_SECRET ki need hoti ha 
    const token = jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET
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

module.exports = authRouter; 