const shoeModel = require("../models/shoe.model")

const getAllShoes = async (req, res) => {
    const response = await shoeModel.find();
    res.status(200).json({
        message: "Lay thanh cong!",
        data: response
    })
}

const getShoeById = async (req, res) => {
    const id = req.params.id;
    const response = await shoeModel.findById(id);
    if (!response) {
        return res.status(400).json({ message: "Khong tim thay id shoe" })
    }
    res.status(200).json({
        message: "Lay thanh cong!",
        data: response
    })
}

const createShoe = async (req, res) => {
    const { name, brand, size, color, price, quantity } = req.body;
    const response = await shoeModel.create({ name, brand, size, color, price, quantity });
    if (!response) {
        return res.status(400).json({ message: "Tao that bai, vui long thu lai!" })
    }
    res.status(200).json({
        message: "Tao thanh cong!",
        data: response
    })
}

const updateShoe = async (req, res) => {
    const id = req.params.id;
    const { name, brand, size, color, price, quantity } = req.body;
    const response = await shoeModel.findByIdAndUpdate(id, { name, brand, size, color, price, quantity }, { new: true, runValidators: true });
    if (!response) {
        return res.status(400).json({ message: "Cap nhat that bai, vui long kiem tra va thu lai!" })
    }
    res.status(200).json({
        message: "Cap nhat thanh cong!",
        data: response
    })
}

const deleteShoe = async (req, res) => {
    const id = req.params.id;
    const response = await shoeModel.findByIdAndDelete(id);
    if (!response) {
        return res.status(400).json({ message: "Xoa that bai, vui long thu lai!" })
    }
    res.status(200).json({
        message: "Xoa thanh cong!",
    })
}

module.exports = {
    getAllShoes,
    getShoeById,
    createShoe,
    updateShoe,
    deleteShoe
}