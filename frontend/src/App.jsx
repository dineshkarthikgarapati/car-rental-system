
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <section id="home" className="welcome-section">
          <h1>Welcome to DriveEasy</h1>

          <p>
            Find the perfect car for your next journey.
          </p>

          <a href="#explore" className="explore-btn">
            Explore Cars
          </a>
        </section>

        <section id="explore" className="content-section">
          <h2>Explore Our Cars</h2>
          <p>
            Discover cars that match your travel needs.
          </p>
        </section>

        <section id="owner" className="content-section">
          <h2>Become a Car Owner</h2>
          <p>
            List your vehicle and connect with customers.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
