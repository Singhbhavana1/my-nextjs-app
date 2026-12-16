
import useSWR from "swr";

const fetcher = (url) =>
  fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }
    return response.json();
  });

export default function Dashboard() {
  const { data, error, isLoading } = useSWR(
    "https://jsonplaceholder.typicode.com/posts",
    fetcher,
    {
      refreshInterval: 10000,
    }
  );

  if (isLoading) {
    return (
      <div className="text-center py-20 text-xl">
        Loading posts...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-600">
        Failed to load posts.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">
        Dashboard
      </h1>

      <p className="text-gray-500 mb-8">
        Posts automatically refresh every 10 seconds.
      </p>

      <div className="space-y-4">
        {data.map((post) => (
          <div
            key={post.id}
            className="border rounded-lg p-5 shadow-sm hover:shadow-md transition"
          >
            <h2 className="font-semibold text-lg text-gray-800">
              {post.id}. {post.title}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}
