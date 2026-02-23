import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-4">
      <Link to="/" className="hover:underline">
        Home
      </Link>
      <Link to="/tasks" className="hover:underline">
        Tasks
      </Link>
    </nav>
  );
}

export default Navbar;