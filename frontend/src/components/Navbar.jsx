import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🚆 SmartRailTracker</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/live-status">Live Status</Link></li>
        <li><Link to="/search-train">Search Train</Link></li>
        <li><Link to="/pnr-status">PNR Status</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;