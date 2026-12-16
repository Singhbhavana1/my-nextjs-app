
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-[70vh] flex flex-col justify-center items-center text-center px-6">

      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        Welcome to MyNextApp!
      </h1>

      <p className="text-gray-600 text-lg mb-8 max-w-xl">
        Explore our website to learn more about us,
        get in touch, and read our latest blogs.
      </p>

      <div className="flex flex-wrap gap-4 justify-center">

        <Link
          href="/about"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          About Us
        </Link>

        <Link
          href="/blog"
          className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-700"
        >
          Explore Blog
        </Link>

      </div>
    </div>
  );
}
