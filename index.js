const express = require("express");
const mongoose = require('mongoose');
const router = require("./routes/accountRoute");

const app = express();
app.use(express.json());

const connectDB = async()=>{
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/atm")
        console.log("MONGODB CONNECTED");
    } catch (error) {
        console.error("error connecting mongodb",error);
    }
}

connectDB();


app.get("/", (req, res) => {
 res.send("Hello Ashish! Express.js is running 🚀");
});

app.use("/api",router)

app.listen(3000, () => {
 console.log("Server running at http://localhost:3000");
});
