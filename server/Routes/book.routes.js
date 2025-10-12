const express = require("express");
const {
  handleBookStoreController,
  handleBooksController,
  handleDeleteBookController,
  handleUpdateBookController,
} = require("../Controller/book.controller");

const router = express.Router();

router.post("/addbook", handleBookStoreController);
router.get("/books", handleBooksController);
router.delete("/books/:id", handleDeleteBookController);
router.put("/books/:id", handleUpdateBookController);

module.exports = router;
