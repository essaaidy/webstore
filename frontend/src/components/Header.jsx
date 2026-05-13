import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          🛍️ WebStore
        </Link>
        <ul className="flex gap-6">
          <li><Link to="/" className="hover:text-blue-200">Home</Link></li>
          <li><Link to="/jokes" className="hover:text-blue-200">Jokes</Link></li>
          <li><Link to="/" className="hover:text-blue-200">Products</Link></li>
          <li><Link to="/" className="hover:text-blue-200">Cart</Link></li>
          <li><Link to="/" className="hover:text-blue-200">Login</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header