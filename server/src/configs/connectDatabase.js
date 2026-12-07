const mongoose = require("mongoose");
require("dotenv").config()

const connectDatabase = async () => {
    const url = process.env.MONGODB_URL;
    if(!url) throw new Error("Thieu bien moi truong MONGODB_URL, vui long kiem tra lai!");
    await mongoose.connect(url);
    console.log("Ket noi thanh cong database!");
}

module.exports = connectDatabase;