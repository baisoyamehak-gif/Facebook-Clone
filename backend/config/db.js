/*const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/facebookDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));*/

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;