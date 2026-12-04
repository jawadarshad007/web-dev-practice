require("dotenv").config() // ya agr nai likha to app .env sa koi vi varible access nai kr skte, and ap ko undefined dekhne ko mile ga.
const app = require("./src/app")
const connectToDb = require("./src/config/database")




connectToDb();



app.listen(3000 , ()=>{
    console.log("Serving is running on port 3000")
})