import BookCard from "./BookCard";

function Books({ books, onViewBook, onEditBook, onDeleteBook}) {
  return (
    <section id="books" className="bg-gray-50 py-16">
        {books.length > 0 && (
  <div className="text-center mb-8">
    <button
      onClick={() => window.location.reload()}
      className="text-blue-600 font-semibold hover:text-blue-800"
    >
      Reset Search & Filters
    </button>
  </div>
)}

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">

          <p className="text-blue-600 font-semibold">
            OUR LIBRARY
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Available Books
          </h2>

          <p className="text-gray-500 mt-3">
            Browse our collection and discover something new.
          </p>

        </div>

        {books.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {books.map((book) => (
              <BookCard
              key={book._id || book.id}
              book={book}
              onViewBook={onViewBook}
              onEditBook={onEditBook}
              onDeleteBook={onDeleteBook}
              />
            ))}

          </div>

        ) : (

          <div className="text-center py-12">

            <div className="text-6xl mb-4">
              🔍
            </div>

            <h3 className="text-xl font-bold text-gray-700">
              No books found
            </h3>

            <p className="text-gray-500 mt-2">
              Try searching with another title, author, or category.
            </p>

          </div>

        )}

      </div>

    </section>
  );
}

export default Books;