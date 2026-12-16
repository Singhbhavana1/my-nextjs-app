
import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMessage() {
      try {
        const response = await fetch("/api/hello");
        const data = await response.json();

        setMessage(data.message);
      } catch (error) {
        setMessage("Unable to fetch API message.");
      } finally {
        setLoading(false);
      }
    }

    fetchMessage();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-20 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">
        Welcome to MyNextApp!
      </h1>

      <p className="text-gray-600 text-lg mb-8">
        Learn Next.js with practical projects.
      </p>

      <div className="bg-blue-50 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-3">
          Custom API Response
        </h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <p className="text-blue-700 font-medium">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
