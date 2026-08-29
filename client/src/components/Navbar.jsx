import { useState } from "react";

function Navbar({ onLogin }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="flex items-center gap-2"
          >
            <span className="text-3xl">📚</span>

            <h1 className="text-2xl font-bold text-gray-800">
              Smart Library
            </h1>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">

            <a
              href="#home"
              className="text-blue-600 font-semibold hover:text-blue-800"
            >
              Home
            </a>

            <a
              href="#books"
              className="text-gray-600 hover:text-blue-600"
            >
              Books
            </a>

            <a
              href="#categories"
              className="text-gray-600 hover:text-blue-600"
            >
              Categories
            </a>

            <a
              href="#about"
              className="text-gray-600 hover:text-blue-600"
            >
              About
            </a>

            <button
              onClick={onLogin}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
            >
              Login
            </button>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-gray-700"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden mt-4 border-t pt-4">

            <div className="flex flex-col gap-4">

              <a
                href="#home"
                onClick={closeMenu}
                className="text-gray-700 hover:text-blue-600"
              >
                Home
              </a>

              <a
                href="#books"
                onClick={closeMenu}
                className="text-gray-700 hover:text-blue-600"
              >
                Books
              </a>

              <a
                href="#categories"
                onClick={closeMenu}
                className="text-gray-700 hover:text-blue-600"
              >
                Categories
              </a>

              <a
                href="#about"
                onClick={closeMenu}
                className="text-gray-700 hover:text-blue-600"
              >
                About
              </a>

              <button
                onClick={() => {
                  closeMenu();
                  onLogin();
                }}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
              >
                Login
              </button>

            </div>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;