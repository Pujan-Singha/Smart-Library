function BookCard({ book, onViewBook, onEditBook, onDeleteBook }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">

      <div className="h-48 bg-blue-100 flex items-center justify-center">
        <span className="text-7xl">
  {book.icon && book.icon !== "??"
    ? book.icon
    : book.category === "Computer Science"
    ? "💻"
    : book.category === "Programming"
    ? "📚"
    : book.category === "Algorithms"
    ? "🧮"
    : book.category === "Science"
    ? "🔭"
    : book.category === "Business"
    ? "💼"
    : book.category === "Fiction"
    ? "📖"
    : book.category === "Self Development"
    ? "🌱"
    : "📚"}
</span>
      </div>

      <div className="p-6">

        <p className="text-sm text-blue-600 font-semibold">
          {book.category}
        </p>

        <h3 className="text-xl font-bold text-gray-800 mt-2">
          {book.title}
        </h3>

        <p className="text-gray-500 mt-2">
          {book.author}
        </p>

        <div className="flex gap-4 mt-5">

          <button
            onClick={() => onViewBook(book)}
            className="text-blue-600 font-semibold hover:text-blue-800"
          >
            View Book →
          </button>

          <button
  onClick={() => {
    console.log("EDIT CLICKED", book);
    onEditBook(book);
  }}
  className="text-green-600 font-semibold hover:text-green-800"
>

<button
  onClick={() => onDeleteBook(book._id)}
  className="mt-3 text-red-600 font-semibold hover:text-red-800 block"
>
  Delete Book
</button>

  Edit
</button>

        </div>

      </div>

    </div>
  );
}

export default BookCard;