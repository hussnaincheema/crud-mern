import React from "react";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { baseUrl } from "../../axiosInstance";

const Home = () => {
  const [bookForm, setBookForm] = useState({
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishDate: "",
  });
  const [loading, setLoading] = useState(false);
  const [books, setBooks] = useState([]);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await baseUrl.get("/book/books");
      console.log("Books API Response:", response.data);

      if (response.data.Success) {
        const sortedBooks = (response.data.books || []).sort((a, b) => {
          // Extract timestamp from MongoDB ObjectId
          const timestampA = parseInt(a._id.substring(0, 8), 16);
          const timestampB = parseInt(b._id.substring(0, 8), 16);
          return timestampB - timestampA; // Descending order
        });
        setBooks(sortedBooks);
      }
    } catch (error) {
      console.error("Error fetching books:", error);
      toast.error("Failed to load books");
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setBookForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !bookForm.BookName ||
      !bookForm.BookTitle ||
      !bookForm.Author ||
      !bookForm.SellingPrice ||
      !bookForm.PublishDate
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      if (editingId) {
        // UPDATE existing book - USING PUT METHOD
        const updateResponse = await baseUrl.put(
          `/book/books/${editingId}`,
          bookForm
        );
        console.log("Update Book Response:", updateResponse.data);

        if (updateResponse.data.Success) {
          await fetchBooks();
          setBookForm({
            BookName: "",
            BookTitle: "",
            Author: "",
            SellingPrice: "",
            PublishDate: "",
          });
          setEditingId(null);
          toast.success("Book updated successfully!");
        } else {
          toast.error(updateResponse.data.Message || "Failed to update book");
        }
      } else {
        // CREATE new book
        const bookResponse = await baseUrl.post("/book/addbook", bookForm);
        console.log("Add Book Response:", bookResponse.data);

        if (bookResponse.data.Success) {
          await fetchBooks();
          setBookForm({
            BookName: "",
            BookTitle: "",
            Author: "",
            SellingPrice: "",
            PublishDate: "",
          });
          toast.success("Book added successfully!");
        } else {
          toast.error(bookResponse.data.Message || "Failed to add book");
        }
      }
    } catch (error) {
      console.error("Error saving book:", error);
      if (error.code === "ERR_NETWORK") {
        toast.error(
          "Cannot connect to server. Please check if backend is running."
        );
      } else {
        toast.error(
          error.response?.data?.Message ||
            "Failed to save book. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (bookId) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      setDeletingId(bookId);
      try {
        const response = await baseUrl.delete(`/book/books/${bookId}`);

        if (response.data.Success) {
          setBooks((prev) => prev.filter((book) => book._id !== bookId));
          toast.success("Book deleted successfully!");
        } else {
          toast.error(response.data.Message || "Failed to delete book");
        }
      } catch (error) {
        console.error("Error deleting book:", error);
      } finally {
        setDeletingId(null);
      }
    }
  };

  const handleUpdate = async (bookId) => {
    try {
      // Find the book to update
      const bookToUpdate = books.find((book) => book._id === bookId);
      if (bookToUpdate) {
        // Pre-fill the form with existing data
        setBookForm({
          BookName: bookToUpdate.BookName,
          BookTitle: bookToUpdate.BookTitle,
          Author: bookToUpdate.Author,
          SellingPrice: bookToUpdate.SellingPrice,
          PublishDate: bookToUpdate.PublishDate,
        });

        // Store the editing ID for the submit function
        setEditingId(bookId);

        // Scroll to form
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (error) {
      console.error("Error preparing update:", error);
      toast.error("Failed to load book data for editing");
    }
  };

  return (
    <div className="w-full px-5 min-h-[calc(100vh-60px)]">
      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="w-full grid grid-cols-5 gap-3 my-4">
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="bookName">Book Name</label>
            <input
              type="text"
              placeholder="Book Name"
              className="w-full border-2 border-gray-300 rounded-sm outline-none h-8 px-2 text-gray-800"
              name="BookName"
              value={bookForm.BookName}
              onChange={handleFormChange}
              disabled={loading}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="bookTitle">Book Title</label>
            <input
              type="text"
              placeholder="Book Title"
              className="w-full border-2 border-gray-300 rounded-sm outline-none h-8 px-2 text-gray-800"
              name="BookTitle"
              value={bookForm.BookTitle}
              onChange={handleFormChange}
              disabled={loading}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="author">Author</label>
            <input
              type="text"
              placeholder="Author"
              className="w-full border-2 border-gray-300 rounded-sm outline-none h-8 px-2 text-gray-800"
              name="Author"
              value={bookForm.Author}
              onChange={handleFormChange}
              disabled={loading}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="sellingPrice">Selling Price</label>
            <input
              type="number"
              placeholder="Selling Price"
              className="w-full border-2 border-gray-300 rounded-sm outline-none h-8 px-2 text-gray-800"
              name="SellingPrice"
              value={bookForm.SellingPrice}
              onChange={handleFormChange}
              disabled={loading}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="publishDate">Published Date</label>
            <input
              type="date"
              placeholder="Published Date"
              className="w-full border-2 border-gray-300 rounded-sm outline-none h-8 px-2 text-gray-800"
              name="PublishDate"
              value={bookForm.PublishDate}
              onChange={handleFormChange}
              disabled={loading}
            />
          </div>
        </div>

        {/* Button */}
        <div className="w-full flex justify-end">
          <button
            type="submit"
            className="bg-gray-700 text-white h-9 w-22 rounded-md cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="w-5 h-5 border-2 border-white rounded-full animate-spin"></div>
                  <div className="absolute top-0 left-0 w-5 h-5 border-2 border-transparent border-t-white rounded-full animate-spin"></div>
                </div>
              </div>
            ) : editingId ? (
              "UPDATE"
            ) : (
              "SUBMIT"
            )}
          </button>
        </div>
      </form>

      {/* Table */}
      <div className="w-full mt-10">
        <div className="w-full">
          <table className="w-full bg-white divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Name
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Title
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Author
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Selling Price
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Publish Date
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {books.length > 0 ? (
                books.map((book) => (
                  <tr key={book._id} className="hover:bg-gray-200">
                    <td className="whitespace-nowrap px-6 py-3">
                      {book.BookName || "N/A"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3">
                      {book.BookTitle || "N/A"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3">
                      {book.Author || "N/A"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3">
                      {book.SellingPrice || "0"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3">
                      {book.PublishDate
                        ? new Date(book.PublishDate).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdate(book._id)}
                          disabled={loading && editingId === book._id}
                          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 disabled:bg-gray-400"
                        >
                          {loading && editingId === book._id
                            ? "Loading..."
                            : "Update"}
                        </button>
                        <button
                          onClick={() => handleDelete(book._id)}
                          disabled={deletingId === book._id}
                          className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 disabled:bg-gray-400"
                        >
                          {deletingId === book._id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500">
                    No books added yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
