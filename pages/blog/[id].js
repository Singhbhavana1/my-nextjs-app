
import blogs from "../../data/blogs";

export default function BlogDetails({ blog }) {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold text-gray-900 mb-6">
        {blog.title}
      </h1>

      <p className="text-gray-500 mb-6">
        {blog.description}
      </p>

      <div className="bg-blue-50 p-6 rounded-xl">
        <p className="text-gray-700 leading-relaxed">
          {blog.content}
        </p>
      </div>

    </div>
  );
}

// Generate static paths for all blogs
export async function getStaticPaths() {
  const paths = blogs.map((blog) => ({
    params: {
      id: blog.id,
    },
  }));

  return {
    paths,
    fallback: false,
  };
}

// Fetch data for each static page
export async function getStaticProps({ params }) {
  const blog = blogs.find(
    (item) => item.id === params.id
  );

  return {
    props: {
      blog,
    },
  };
}
