import Link from "next/link";

const Header = () => {
  const navItems = [
    { name: "Home", href: "https://portfolio-osman-red.vercel.app/" },
    { name: "About", href: "/about" },
    { name: "History", href: "/history" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="flex items-center justify-between px-12 py-6 border-b border-gray-100">
      {/* Logo / Name */}
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-sm bg-[#FF7800] shadow-md" />
        <span className="font-bold tracking-wide text-gray-700">
          Osman Goni
        </span>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex items-center gap-8 text-sm text-gray-500">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="hover:text-gray-900 transition-colors"
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
