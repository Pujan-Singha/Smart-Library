const API_URL = "http://localhost:5000/api/books";

// Get all books
export const getBooks = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  return response.json();
};

// Get one book
export const getBookById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch book");
  }

  return response.json();
};

// Add a new book
export const addBook = async (book) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(book),
  });

  if (!response.ok) {
    throw new Error("Failed to add book");
  }

  return response.json();
};
// Update a book
export const updateBook = async (id, book) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description || "",
      icon: book.icon || "📚",
      available: book.available ?? true,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error("Update error:", errorData);
    throw new Error(errorData.message || "Failed to update book");
  }

  return response.json();
};
// Delete a book
export const deleteBook = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete book");
  }

  return response.json();
};