const express = require("express");
const {
  handleBookStoreController,
  handleBooksController,
  handleDeleteBookController,
} = require("../Controller/book.controller");

const router = express.Router();

router.post("/addbook", handleBookStoreController);
router.get("/books", handleBooksController);
router.delete("/books/:id", handleDeleteBookController);

module.exports = router;
