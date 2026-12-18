
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">

        <Link href="/" className="text-2xl font-bold text-blue-600">
          ✏️ BlogVista
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium">
          <Link href="/" className="text-blue-600">Home</Link>
          <Link href="#about" className="hover:text-blue-600">About</Link>
          <Link href="#blogs" className="hover:text-blue-600">Blogs</Link>
          <Link href="#categories" className="hover:text-blue-600">Categories</Link>
          <Link href="#contact" className="hover:text-blue-600">Contact</Link>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search blogs..."
            className="w-36 md:w-44 px-3 py-2 border rounded-full text-sm outline-none"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
            Subscribe
          </button>
        </div>

      </nav>
    </header>
  );
}
