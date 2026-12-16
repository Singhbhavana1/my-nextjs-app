
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", formData);

    setSubmitted(true);
  };

  return (
    <div className="min-h-[70vh] max-w-2xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Contact Us
      </h1>

      <p className="text-gray-600 mb-8">
        Have a question? Feel free to contact us.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">

        <div>
          <label className="block font-medium mb-2">
            Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter your name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter your email"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Message
          </label>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            placeholder="Write your message"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Send Message
        </button>

        {submitted && (
          <p className="text-green-600 font-medium">
            Thank you! Your message has been submitted.
          </p>
        )}

      </form>
    </div>
  );
}
