function Categories({ onSelectCategory }) {
  const categories = [
    {
      icon: "📖",
      name: "Fiction",
      description: "Stories, novels and literature",
    },
    {
      icon: "💻",
      name: "Computer Science",
      description: "Programming and technology",
    },
    {
      icon: "🔬",
      name: "Science",
      description: "Explore science and discovery",
    },
    {
      icon: "🎓",
      name: "Academic",
      description: "Books for study and education",
    },
    {
      icon: "🎨",
      name: "Arts",
      description: "Art, design and creativity",
    },
    {
      icon: "💼",
      name: "Business",
      description: "Business and entrepreneurship",
    },
  ];

  return (
    <section id="categories" className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold">
            EXPLORE OUR COLLECTION
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Browse by Category
          </h2>

          <p className="text-gray-500 mt-3">
            Find books based on your interests and learning needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => onSelectCategory(category.name)}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition text-left"
            >

              <div className="text-4xl mb-4">
                {category.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-800">
                {category.name}
              </h3>

              <p className="text-gray-500 mt-2">
                {category.description}
              </p>

              <p className="mt-4 text-blue-600 font-semibold">
                View Books →
              </p>

            </button>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Categories;