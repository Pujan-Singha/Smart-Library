function About() {
  return (
    <section id="about" className="bg-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Illustration */}
          <div className="bg-blue-600 rounded-2xl p-12 text-center">
            <div className="text-8xl">
              📚
            </div>

            <h3 className="text-2xl font-bold text-white mt-6">
              Knowledge at Your Fingertips
            </h3>

            <p className="text-blue-100 mt-3">
              Discover books and make learning easier.
            </p>
          </div>

          {/* Content */}
          <div>
            <p className="text-blue-600 font-semibold">
              ABOUT SMART LIBRARY
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
              A Smarter Way to Manage Your Library
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              Smart Library is a web-based library management
              system designed to provide a simple and convenient
              way to discover and manage books.
            </p>

            <p className="text-gray-600 mt-4 leading-relaxed">
              The system will allow students to search for books,
              check availability, borrow books, and manage their
              borrowing activities from one place.
            </p>

            <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Learn More
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;