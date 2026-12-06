const express = require("express")
const authRouter = require("./routes/auth.routes")
const cookieParser = require("cookie-parser")


const app = express();
app.use(express.json())
app.use(cookieParser()) // ab ap ka server cookie-storage ma data read/write kr skhata ha

// /api/auth is a prefix
app.use("/api/auth", authRouter) // now yo hit register api by /api/auth/register

module.exports = app;