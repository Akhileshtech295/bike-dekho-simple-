export default function HeroSection() {
  return (
    <section className="relative bg-gray-100">
      {/* Background image */}
      <img
        src="/front.jpg"
        alt="Triumph Thruxton 400"
        className="w-full h-[500px] object-cover"
      />

      {/* Search box */}
      <div className="absolute top-10 left-10 bg-white p-6 rounded-lg shadow-lg w-80">
        <h2 className="text-xl font-bold mb-4">Search the right bike</h2>
        <div className="flex gap-2 mb-4">
          <button className="bg-black text-white px-4 py-1 rounded">
            New Bike
          </button>
          <button className="bg-gray-200 px-4 py-1 rounded">Used Bike</button>
        </div>
        <div className="mb-2">
          <label className="flex gap-2 items-center">
            <input type="radio" name="searchType" defaultChecked /> By Brand
          </label>
          <label className="flex gap-2 items-center">
            <input type="radio" name="searchType" /> By Budget
          </label>
        </div>
        <select className="w-full border p-2 mb-2">
          <option>Select Brand</option>
          <option>Hero</option>
          <option>Honda</option>
        </select>
        <select className="w-full border p-2 mb-4">
          <option>Select Model</option>
          <option>Splendor</option>
          <option>Shine</option>
        </select>
        <button className="bg-red-600 text-white w-full py-2 rounded">
          Search
        </button>
      </div>

      {/* Bike details */}
      <div className="absolute bottom-10 right-10 bg-white/70 p-4 rounded-lg">
        <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">
          LAUNCHED
        </span>
        <h3 className="text-2xl font-bold mt-2">Triumph Thruxton 400</h3>
        <p className="text-sm">Looks Gorgeous</p>
        <button className="mt-2 bg-white text-black border px-4 py-1 rounded">
          Know More
        </button>
      </div>
    </section>
  );
}
