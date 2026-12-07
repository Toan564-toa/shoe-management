const mongoose = require("mongoose");

const shoeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [ true, "Ten la bat buoc!"]
        },
        brand:{
            type: String,
            required: [true, "Hang la bat buoc!"]
        },
        size: {
            type: String,
            required: [true, "Kich co la bat buoc!"]
        },
        color: {
            type: String,
            required: [true, "Mau sac la bat buoc!"]
        },
        price: {
            type: String,
            required: [true, "Gia tien la bat buoc!"],
            min: [0, "Gia tien phai lon hon 0"]
        },
        quantity: {
            type: String, 
            required: [true, "So luong la bat buoc!"],
            min: [0, "So luong phai lon hon 0"]
        }
    },
    {
        timestamps: true
    }
)

module.exports = mongoose.model("shoes", shoeSchema);