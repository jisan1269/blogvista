
import Header from "./components/Header";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-blue-50 rounded-2xl p-10 md:p-16">
          <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm">
            Welcome to BlogVista
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mt-5 text-gray-900">
            Read. Learn. <span className="text-blue-600">Grow.</span>
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            নতুন কিছু জানুন, নিজের জ্ঞানকে আরও উন্নত করুন।
          </p>

          <a href="#blogs" className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-full">
            Explore Blogs →
          </a>
        </div>
      </section>

      {/* Latest Blogs Section */}
      <section id="blogs" className="max-w-7xl mx-auto px-6 pb-12">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-blue-600 pl-3">
            Latest Blogs
          </h2>

          <a href="#blogs" className="text-blue-600 text-sm font-medium">
            View All Blogs →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Blog 1 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500" alt="Laptop" className="w-full h-40 object-cover" />
            <div className="p-4">
              <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">Technology</span>
              <h3 className="font-bold mt-3">Next.js কি এবং কেন ব্যবহার করা হয়?</h3>
              <p className="text-gray-500 text-sm mt-2">Next.js একটি জনপ্রিয় React framework, যা দিয়ে আধুনিক website তৈরি করা যায়।</p>
              <p className="text-gray-400 text-xs mt-4">Dec 15, 2026</p>
            </div>
          </div>

          {/* Blog 2 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=500" alt="Motorcycle" className="w-full h-40 object-cover" />
            <div className="p-4">
              <span className="bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full">Lifestyle</span>
              <h3 className="font-bold mt-3">মোটরসাইকেলে কোথায় ঘুরতে যাওয়া যায়?</h3>
              <p className="text-gray-500 text-sm mt-2">ভ্রমণ আমাদের নতুন অভিজ্ঞতা এবং সুন্দর স্মৃতি উপহার দেয়।</p>
              <p className="text-gray-400 text-xs mt-4">Dec 12, 2026</p>
            </div>
          </div>

          {/* Blog 3 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500" alt="Healthy Food" className="w-full h-40 object-cover" />
            <div className="p-4">
              <span className="bg-orange-100 text-orange-600 text-xs px-3 py-1 rounded-full">Health</span>
              <h3 className="font-bold mt-3">প্রতিদিন ফল খাওয়ার উপকারিতা</h3>
              <p className="text-gray-500 text-sm mt-2">সুস্থ থাকতে প্রতিদিনের খাবারে ফলমূল রাখা অত্যন্ত গুরুত্বপূর্ণ।</p>
              <p className="text-gray-400 text-xs mt-4">Dec 10, 2026</p>
            </div>
          </div>

          {/* Blog 4 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500" alt="Plant" className="w-full h-40 object-cover" />
            <div className="p-4">
              <span className="bg-purple-100 text-purple-600 text-xs px-3 py-1 rounded-full">Education</span>
              <h3 className="font-bold mt-3">নতুন কিছু শেখার সহজ উপায়</h3>
              <p className="text-gray-500 text-sm mt-2">নিয়মিত অনুশীলন এবং ধৈর্য নতুন কিছু শিখতে সাহায্য করে।</p>
              <p className="text-gray-400 text-xs mt-4">Dec 08, 2026</p>
            </div>
          </div>

        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="bg-blue-100 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-4">
            <div className="text-5xl">📩</div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Subscribe to Our Newsletter
              </h2>

              <p className="text-gray-600 text-sm mt-2">
                আমাদের নতুন ব্লগ এবং আপডেট পেতে সাবস্ক্রাইব করুন।
              </p>
            </div>
          </div>

          <form className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="px-4 py-3 rounded-lg border border-gray-200 outline-none w-full sm:w-64"
            />

            <button
              type="button"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Subscribe
            </button>
          </form>

        </div>
      </section>
      <Footer />
    </main>
  );
}
