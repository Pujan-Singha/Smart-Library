function WhyChooseUs() {
  const features = [
    {
      icon: "🔎",
      title: "Easy Book Search",
      description:
        "Quickly find books by title, author, or category.",
    },
    {
      icon: "📚",
      title: "Large Collection",
      description:
        "Explore a wide range of academic and general books.",
    },
    {
      icon: "⚡",
      title: "Fast & Simple",
      description:
        "A clean and simple interface makes the library easy to use.",
    },
    {
      icon: "🔐",
      title: "Secure Access",
      description:
        "Users will have secure accounts for managing their library activity.",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold">
            WHY SMART LIBRARY?
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Everything You Need in One Place
          </h2>

          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Smart Library is designed to make discovering and
            managing books easier for students and readers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="text-center p-6 rounded-xl border border-gray-100 hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4">
                {feature.icon}
              </div>

              <h3 className="text-lg font-bold text-gray-800">
                {feature.title}
              </h3>

              <p className="text-gray-500 mt-3 text-sm">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;