
export default function About() {
  return (
    <div className="min-h-[70vh] max-w-5xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold text-gray-900 mb-6">
        About Us
      </h1>

      <p className="text-lg text-gray-600 leading-relaxed mb-6">
        Welcome to MyNextApp! This website is built
        using Next.js and Tailwind CSS.
      </p>

      <p className="text-gray-600 leading-relaxed mb-6">
        Our goal is to create a simple, responsive,
        and user-friendly web application while
        learning modern frontend development.
      </p>

      <div className="bg-blue-50 p-6 rounded-xl">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          Technologies We Use
        </h2>

        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Next.js</li>
          <li>React.js</li>
          <li>Tailwind CSS</li>
          <li>JavaScript</li>
        </ul>
      </div>

    </div>
  );
}
