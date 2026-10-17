import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h2>🚆 SmartRailTracker</h2>

      <p>
        Track trains, check PNR status, search schedules, and stay
        updated with railway information.
      </p>

      <div className="footer-links">
        <a href="/">Home</a>
        <a href="/search-train">Search Train</a>
        <a href="/live-status">Live Status</a>
        <a href="/pnr-status">PNR Status</a>
      </div>

      <p className="copyright">
        © 2026 SmartRailTracker. Built with React & Node.js.
      </p>
    </footer>
  );
}

export default Footer;