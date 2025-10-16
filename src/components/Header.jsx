export default function Header() {
  return (
    <header className="bg-gray-100 shadow-sm p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">SM Translines</h1>
      <nav>
        <ul className="flex gap-6 text-gray-700">
          <li>
            <a href="#home" className="hover:text-blue-600">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-600">
              About
            </a>
          </li>
          <li>
            <a href="#services" className="hover:text-blue-600">
              Services
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-600">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
