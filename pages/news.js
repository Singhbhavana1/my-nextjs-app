
export default function News({ posts, lastUpdated }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-3">
        Latest News
      </h1>

      <p className="text-gray-500 mb-8">
        Last Updated: {lastUpdated}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="border rounded-xl p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold mb-3">
              {post.title}
            </h2>

            <p className="text-gray-600">
              {post.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=10"
  );

  const posts = await response.json();

  return {
    props: {
      posts,
      lastUpdated: new Date().toLocaleString("en-IN"),
    },
    revalidate: 10,
  };
}
