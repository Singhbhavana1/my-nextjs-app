
import Link from "next/link";
import { useRouter } from "next/router";

const Header = () => {
  const router = useRouter();

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Blog", path: "/blog" },
  { name: "Products", path: "/products" },
  { name: "Dashboard", path: "/dashboard" },
];

  return (
    <header className="bg-white shadow-md">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          MyNextApp
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6">
          {navLinks.map((link) => {
            const isActive =
              link.path === "/"
                ? router.pathname === "/"
                : router.pathname.startsWith(link.path);

            return (
              <Link
                key={link.path}
                href={link.path}
                className={`font-medium transition-colors ${
                  isActive
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

      </nav>
    </header>
  );
};

export default Header;
