
import Link from "next/link";
import blogs from "../../data/blogs";

export default function Blog() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Our Blog
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="border border-gray-200 rounded-xl p-6 shadow-sm"
          >
            <h2 className="text-xl font-bold mb-3">
              {blog.title}
            </h2>

            <p className="text-gray-600 mb-5">
              {blog.description}
            </p>

            <Link
              href={`/blog/${blog.id}`}
              className="text-blue-600 font-semibold hover:underline"
            >
              Read More →
            </Link>
          </div>
        ))}

      </div>
    </div>
  );
}
