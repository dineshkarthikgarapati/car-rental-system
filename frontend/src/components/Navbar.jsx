
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        DriveEasy
      </div>

      <div className="navbar-links">
        <a href="#home">Home</a>
        <a href="#explore">Explore Cars</a>
        <a href="#owner">Become an Owner</a>
      </div>

      <div className="navbar-actions">
        <a href="#login" className="login-btn">
          Login
        </a>

        <a href="#register" className="register-btn">
          Register
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
