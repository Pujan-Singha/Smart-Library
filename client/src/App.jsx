import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Categories from "./components/Categories";
import WhyChooseUs from "./components/WhyChooseUs";
import About from "./components/About";
import Footer from "./components/Footer";
import Books from "./components/Books";
import LoginModal from "./components/LoginModal";
import {
  getBooks,
  addBook,
  updateBook,
  deleteBook
} from "./api/booksApi";
function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showLogin, setShowLogin] = useState(false);

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddBook, setShowAddBook] = useState(false);
  const [newBook, setNewBook] = useState({
  title: "",
  author: "",
  category: "",
  description: "",
  available: true,
});
const [editingBook, setEditingBook] = useState(null);

const handleEditBook = async (e) => {
  e.preventDefault();

  try {
    const updatedBook = await updateBook(
      editingBook._id,
      editingBook
    );

    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book._id === updatedBook._id ? updatedBook : book
      )
    );

    setEditingBook(null);

    alert("Book updated successfully!");
  } catch (error) {
    console.error(error);
    alert("Failed to update book.");
  }
};


const handleAddBook = async (e) => {
  e.preventDefault();

  try {
    const createdBook = await addBook(newBook);

    setBooks((currentBooks) => [...currentBooks, createdBook]);

    setNewBook({
      title: "",
      author: "",
      category: "",
      description: "",
      available: true,
    });

    setShowAddBook(false);

    alert("Book added successfully!");
  } catch (error) {
    alert("Failed to add book.");
    console.error(error);
  }
};

const handleDeleteBook = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this book?"
  );

  if (!confirmDelete) return;

  try {
    await deleteBook(id);

    setBooks((prevBooks) =>
      prevBooks.filter((book) => book._id !== id)
    );

    alert("Book deleted successfully!");
  } catch (error) {
    alert("Failed to delete book.");
    console.error(error);
  }
};


    useEffect(() => {
    const loadBooks = async () => {
      try {
        const data = await getBooks();
        setBooks(data);
      } catch (error) {
        console.error(error);
        setError("Failed to load books from the server.");
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []);


  const filteredBooks = books.filter((book) => {
  const matchesSearch =
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.category.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesCategory =
    selectedCategory === "" ||
    book.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar onLogin={() => setShowLogin(true)} />

      {/* Hero Section */}
      <section id="home" className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">

          <p className="text-blue-200 text-lg mb-4">
            Welcome to Smart Library
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Discover Your Next Great Book
          </h1>

          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10">
            Explore our collection of books, discover new knowledge,
            and make your learning journey smarter.
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto flex bg-white rounded-xl p-2">
            <input
              type="text"
              placeholder="Search for a book..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-3 text-gray-700 outline-none"
            />

            <button 
            onClick={() => {
              document.getElementById("books")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Search
            </button>
          </div>

          <button className="mt-6 bg-white text-blue-600 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100">
            Explore Books
          </button>

        </div>
      </section>

      {/* Featured Books */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-10">
          <p className="text-blue-600 font-semibold">
            OUR COLLECTION
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Featured Books
          </h2>

          <p className="text-gray-500 mt-3">
            Explore some of the books available in our library.
          </p>
        </div>

        {/* Book Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {books.slice(0, 3).map((book) => (
  <div
    key={book._id || book.id}
    className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
  >

    <div className="h-48 bg-blue-100 flex items-center justify-center">
      <span className="text-7xl">
        {book.title === "Clean Code"
          ? "📘"
          : book.title === "The Pragmatic Programmer"
          ? "📗"
          : book.title === "Introduction to Algorithms"
          ? "📕"
          : "📚"}
      </span>
    </div>

    <div className="p-6">

      <h3 className="text-xl font-bold text-gray-800">
        {book.title}
      </h3>

      <p className="text-gray-500 mt-2">
        {book.author}
      </p>

      <button
        onClick={() => setSelectedBook(book)}
        className="mt-5 text-blue-600 font-semibold hover:text-blue-800"
      >
        View Book →
      </button>

    </div>

  </div>
))}

        </div>

      </section>
            {loading && (
        <div className="text-center py-10">
          <p className="text-gray-500">Loading books...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-10">
          <p className="text-red-500">{error}</p>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
  <button
    onClick={() => setShowAddBook(!showAddBook)}
    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
  >
    {showAddBook ? "Close Add Book" : "+ Add New Book"}
  </button>
</div>

{showAddBook && (
  <section className="max-w-3xl mx-auto px-6 mb-12">
    <div className="bg-white rounded-xl shadow-md p-8">

      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Add New Book
      </h2>

      <form onSubmit={handleAddBook} className="space-y-4">

        <input
          type="text"
          placeholder="Book title"
          value={newBook.title}
          onChange={(e) =>
            setNewBook({
              ...newBook,
              title: e.target.value,
            })
          }
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="text"
          placeholder="Author"
          value={newBook.author}
          onChange={(e) =>
            setNewBook({
              ...newBook,
              author: e.target.value,
            })
          }
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={newBook.category}
          onChange={(e) =>
            setNewBook({
              ...newBook,
              category: e.target.value,
            })
          }
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <textarea
          placeholder="Book description"
          value={newBook.description}
          onChange={(e) =>
            setNewBook({
              ...newBook,
              description: e.target.value,
            })
          }
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Add Book
        </button>

      </form>

    </div>
  </section>
)}


{editingBook && (
  <section className="max-w-3xl mx-auto px-6 mb-12">
    <div className="bg-white rounded-xl shadow-md p-8">

      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Edit Book
      </h2>

      <form onSubmit={handleEditBook} className="space-y-4">

        <input
          type="text"
          value={editingBook.title}
          onChange={(e) =>
            setEditingBook({
              ...editingBook,
              title: e.target.value,
            })
          }
          className="w-full border rounded-lg px-4 py-3 outline-none"
          placeholder="Book title"
          required
        />

        <input
          type="text"
          value={editingBook.author}
          onChange={(e) =>
            setEditingBook({
              ...editingBook,
              author: e.target.value,
            })
          }
          className="w-full border rounded-lg px-4 py-3 outline-none"
          placeholder="Author"
          required
        />

        <input
          type="text"
          value={editingBook.category}
          onChange={(e) =>
            setEditingBook({
              ...editingBook,
              category: e.target.value,
            })
          }
          className="w-full border rounded-lg px-4 py-3 outline-none"
          placeholder="Category"
          required
        />

        <textarea
          value={editingBook.description || ""}
          onChange={(e) =>
            setEditingBook({
              ...editingBook,
              description: e.target.value,
            })
          }
          className="w-full border rounded-lg px-4 py-3 outline-none"
          placeholder="Description"
          rows="4"
        />

        <div className="flex gap-4">

          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
          >
            Save Changes
          </button>

          <button
            type="button"
            onClick={() => setEditingBook(null)}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  </section>
)}


      
      {!loading && !error && (
        <Books
          books={filteredBooks}
          onViewBook={setSelectedBook}
          onEditBook={setEditingBook}
          onDeleteBook={handleDeleteBook}
        />
      )}
      {selectedBook && (
  <section className="bg-white py-16 border-t">

    <div className="max-w-4xl mx-auto px-6">

      <div className="bg-gray-50 rounded-2xl p-8 shadow-md">

        <div className="flex flex-col md:flex-row gap-8 items-center">

          {/* Book Icon */}
          <div className="w-48 h-56 bg-blue-100 rounded-xl flex items-center justify-center">
            <span className="text-8xl">
              {selectedBook.icon}
            </span>
          </div>

          {/* Book Information */}
          <div className="flex-1">

            <p className="text-blue-600 font-semibold">
              {selectedBook.category}
            </p>

            <h2 className="text-3xl font-bold text-gray-800 mt-2">
              {selectedBook.title}
            </h2>

            <p className="text-gray-600 text-lg mt-3">
              Author: {selectedBook.author}
            </p>

            <p className="text-gray-500 mt-4 leading-relaxed">
              This book is available in the Smart Library collection.
              Users can explore the book information and later check
              its availability through the library system.
            </p>

            <button
              onClick={() => setSelectedBook(null)}
              className="mt-6 bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900"
            >
              Close Details
            </button>

          </div>

        </div>

      </div>

    </div>

  </section>
)}
      <Categories
  onSelectCategory={(category) => {
    setSelectedCategory(category);

    document.getElementById("books")?.scrollIntoView({
      behavior: "smooth",
    });
  }}
/>
      <WhyChooseUs />
      <About />
      <Footer />

    {showLogin && (
  <LoginModal
    onClose={() => setShowLogin(false)}
  />
)}
    </div>
  );
}

export default App;