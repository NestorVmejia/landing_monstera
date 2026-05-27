export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/20 border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        <h1 className="text-2xl tracking-[6px] font-semibold">
          <a href="#menu">MONSTERA</a>
        </h1>

        <ul className="flex gap-8 text-sm uppercase tracking-[3px] text-gray-200">
          <li className="cursor-pointer hover:text-white transition">
            <a href="#experience">MENU</a>
          </li>

          <li className="cursor-pointer hover:text-white transition">
            <a href="#gallery">GALLERY</a>
          </li>

          <li className="cursor-pointer hover:text-white transition">
            <a href="#workshops">WORKSHOPS</a>
          </li>
        </ul>

      </nav>
    </header>
  );
}