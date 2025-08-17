import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="w-full flex justify-between items-center p-4 bg-white shadow">
      <div className="text-2xl font-bold">DeepSafe</div>
      <div className="flex gap-4">
        <a href="http://localhost:5173/home" className="hover:underline">Home</a>
        <Link to="/demo" className="hover:underline">Live Demo</Link>
      </div>
    </nav>
  )
}

export default Navbar
