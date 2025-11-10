export default function Navbar() {
  return (
    <header className="fixed w-full z-50 bg-white/95 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a
          href="#"
          className="font-semibold text-2xl tracking-tight text-gray-900 hover:text-primary transition-colors"
        >
          Maamannar Marudhu Pandiyar Mandapam
        </a>

        <nav className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
          {["About", "Services", "Gallery", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-primary transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#booking"
          className="hidden md:inline-block bg-primary text-white px-5 py-2.5 rounded-md font-medium shadow-sm hover:bg-primary/90 hover:shadow-md transition-all"
          style={{ backgroundColor: "#e63946" }}
        >
          Book Now
        </a>
      </div>
    </header>
  );
}
