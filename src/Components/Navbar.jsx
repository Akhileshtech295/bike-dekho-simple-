export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src="https://bikeshala.in/wp-content/uploads/2023/04/BikeDekho-Logo.png" alt="BikeDekho" className="h-8" />
      </div>

      {/* Menu */}
      <ul className="hidden md:flex gap-6 font-semibold text-gray-700">
        <li className="cursor-pointer hover:text-red-500">BIKES</li>
        <li className="cursor-pointer hover:text-red-500">SCOOTERS</li>
        <li className="cursor-pointer hover:text-red-500">ELECTRIC ZONE</li>
        <li className="cursor-pointer hover:text-red-500">BIKE FINANCE</li>
        <li className="cursor-pointer hover:text-red-500">USED BIKES</li>
        <li className="cursor-pointer hover:text-red-500">NEWS & VIDEOS</li>
      </ul>

      {/* Search + Login */}
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search Bikes or Scooters"
          className="border rounded-full px-4 py-1 text-sm"
        />
        <button className="text-sm font-semibold">Login / Register</button>
      </div>
    </nav>
  );
}
