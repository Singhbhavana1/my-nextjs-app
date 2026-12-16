
import Image from "next/image";

export default function ProductDetails({ product }) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        <div className="bg-white border rounded-xl p-8">
          <Image
            src={product.image}
            alt={product.title}
            width={500}
            height={500}
            className="w-full h-80 object-contain"
          />
        </div>

        <div>
          <p className="text-sm text-blue-600 uppercase font-semibold mb-3">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 leading-relaxed mb-6">
            {product.description}
          </p>

          <p className="text-2xl font-bold text-blue-600">
            ${product.price}
          </p>
        </div>

      </div>
    </div>
  );
}

export async function getServerSideProps({ params }) {
  const response = await fetch(
    `https://fakestoreapi.com/products/${params.id}`
  );

  if (!response.ok) {
    return {
      notFound: true,
    };
  }

  const product = await response.json();

  return {
    props: {
      product,
    },
  };
}
