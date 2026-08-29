function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              📚 Smart Library
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">
              A smart and simple way to discover,
              explore and manage your library.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 mt-4">
              <a href="#" className="hover:text-white">
                Home
              </a>

              <a href="#" className="hover:text-white">
                Books
              </a>

              <a href="#" className="hover:text-white">
                Categories
              </a>

              <a href="#" className="hover:text-white">
                About
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg">
              Contact
            </h3>

            <p className="mt-4">
              📧 smartlibrary@example.com
            </p>

            <p className="mt-2">
              📍 University Library
            </p>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © 2026 Smart Library. All rights reserved.
        </div>

      </div>

    </footer>
  );
}

export default Footer;