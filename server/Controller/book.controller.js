const { Book } = require("../Modal/book.model");

const handleBookStoreController = async (req, res) => {
  try {
    const body = req.body;

    if (
      !body.BookName ||
      !body.BookTitle ||
      !body.Author ||
      !body.SellingPrice
    ) {
      return res
        .status(400)
        .json({ Message: "All Fields are required", Success: false });
    }

    const addBooks = await Book.create(body);

    // OR
    // const addBooks = new Book(body);
    // await addBooks.save();

    return res.status(200).json({
      Message: "Data created successfully",
      Success: true,
      Id: addBooks._id,
    });
  } catch (error) {
    return res.status(500).json({ Message: error.message, Success: false });
  }
};

const handleBooksController = async (req, res) => {
  try {
    const books = await Book.find({});

    return res.status(200).json({
      Message: "All Books Fetched Successfully",
      Success: true,
      TotalCount: books.length,
      books: books,
    });
  } catch (error) {
    return res.status(500).json({ Message: error.message, Success: false });
  }
};

const handleDeleteBookController = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({
        Message: "Book not found",
        Success: false,
      });
    }

    return res.status(200).json({
      Message: "Book deleted successfully",
      Success: true,
    });
  } catch (error) {
    return res.status(500).json({
      Message: error.message,
      Success: false,
    });
  }
};

const handleUpdateBookController = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if book exists
    const existingBook = await Book.findById(id);
    if (!existingBook) {
      return res.status(404).json({
        Message: "Book not found",
        Success: false,
      });
    }

    // Update the book
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      updateData,
      { 
        new: true, // Return updated document
        runValidators: true // Run model validations
      }
    );

    return res.status(200).json({
      Message: "Book updated successfully",
      Success: true,
      updatedBook: updatedBook,
    });
  } catch (error) {
    return res.status(500).json({
      Message: error.message,
      Success: false,
    });
  }
};

module.exports = {
  handleBookStoreController,
  handleBooksController,
  handleDeleteBookController,
  handleUpdateBookController
};
