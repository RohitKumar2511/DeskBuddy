import React from "react";
import "./App.css";
import Logo from "./Assets/logo/logo.png"; 

function App() {
  return (
    <div className="App">
      <header className="navbar">
        <div className="nav-container">
          <img src={Logo} alt="DeskBuddy Logo" className="main-logo" />
          <nav className="menu">
            <a href="#nature">Nature</a>
            <a href="#indian-classic">Indian Classic</a>
            <a href="#western">Western Music</a>
            <a href="#about">About Us</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="nature" className="section">
          <h2>Nature Sounds</h2>
          <p>Relax to calming natural ambiances — rain, forest, ocean waves, and more.</p>
        </section>
        <section id="indian-classic" className="section">
          <h2>Indian Classical</h2>
          <p>Experience the serene ragas and rhythms of traditional Indian music.</p>
        </section>
        <section id="western" className="section">
          <h2>Western Music</h2>
          <p>Enjoy popular Western genres — rock, jazz, pop, and symphonies.</p>
        </section>
        <section id="about" className="section about">
          <h2>About DeskBuddy</h2>
          <p>
            DeskBuddy helps you focus and relax with curated sounds and melodies from across the world.
          </p>
        </section>
      </main>

      <footer>
        <p>© 2025 DeskBuddy. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
