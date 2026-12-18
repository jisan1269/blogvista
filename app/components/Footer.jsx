
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Logo */}
          <div>
            <h2 className="text-2xl font-bold text-blue-400">
              ✏️ BlogVista
            </h2>
            <p className="text-gray-400 mt-3 text-sm">
              Read. Learn. Grow. Explore new ideas and knowledge with BlogVista.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/" className="hover:text-blue-400">Home</Link></li>
              <li><Link href="#about" className="hover:text-blue-400">About</Link></li>
              <li><Link href="#blogs" className="hover:text-blue-400">Blogs</Link></li>
              <li><Link href="#categories" className="hover:text-blue-400">Categories</Link></li>
              <li><Link href="#contact" className="hover:text-blue-400">Contact</Link></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Follow Us</h3>
            <div className="flex gap-4 text-gray-400 text-sm">
              <a href="https://facebook.com" target="_blank" className="hover:text-blue-400">Facebook</a>
              <a href="https://instagram.com" target="_blank" className="hover:text-blue-400">Instagram</a>
              <a href="https://linkedin.com" target="_blank" className="hover:text-blue-400">LinkedIn</a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-8 pt-5 text-center text-gray-400 text-sm">
          © 2026 BlogVista. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}
