const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: String,
    // aik email sa aik hi user register kr sakhe
    email: {
        type: String,
        unique: [true, "With this email user already exist"]
    },
    password: String 
})


const userModel = mongoose.model("users", userSchema)

module.exports = userModel;



