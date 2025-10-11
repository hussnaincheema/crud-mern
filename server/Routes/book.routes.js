const express = require("express");
const { handleBookStoreController } = require("../Controller/book.controller");

const router = express.Router();

router.post("/addbook", handleBookStoreController);

module.exports = router;
