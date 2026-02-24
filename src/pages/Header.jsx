
function Header() {
  return (
    <header className="bg-red-800 text-white p-4  text-2xl font-bold flex items-center justify-between">
      <h1>MY Shop</h1>
      <ul className="flex justify-center space-x-4 mt-2">
        <li><a href="/" className="hover:underline">Home</a></li>
        <li><a href="/products" className="hover:underline">Products</a></li>
        <li><a href="/about" className="hover:underline">About</a></li>
      </ul>
      <button className="bg-white text-red-800 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors">shop now</button>
    </header>
  );
}

export default Header;