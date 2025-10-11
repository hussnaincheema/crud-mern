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

module.exports = { handleBookStoreController };
