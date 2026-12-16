
import Link from "next/link";
import Image from "next/image";

export default function Products({ products }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-xl p-5 shadow-sm hover:shadow-lg transition"
          >
            <Image
              src={product.image}
              alt={product.title}
              width={300}
              height={300}
              className="w-full h-48 object-contain mb-4"
            />

            <h2 className="font-semibold text-gray-800 mb-2">
              {product.title}
            </h2>

            <p className="text-blue-600 font-bold mb-4">
              ${product.price}
            </p>

            <Link
              href={`/products/${product.id}`}
              prefetch={true}
              className="text-blue-600 hover:underline"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const response = await fetch(
    "https://fakestoreapi.com/products"
  );

  const products = await response.json();

  return {
    props: {
      products,
    },
    revalidate: 60,
  };
}
