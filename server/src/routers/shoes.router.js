const express = require("express");
const { getAllShoes,
    getShoeById,
    createShoe,
    updateShoe,
    deleteShoe } = require("../controllers/shoe.controller");
const validateShoe = require("../validates/shoe.validate");

const routers = express.Router();

routers.get(`/`, getAllShoes);
routers.get(`/:id`, getShoeById);
routers.post(`/`, validateShoe, createShoe);
routers.put(`/:id`, validateShoe, updateShoe);
routers.delete(`/:id`, deleteShoe);

module.exports = routers;