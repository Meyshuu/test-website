import React, { useState, useEffect } from 'react';
import GooeyNav from './GooeyNav';

const items = [
  { label: "Home", href: "#" },
  { label: "Wishlist", href: "#" },
  { label: "Library", href: "#" },
  { label: "Profile", href: "#" },
  { label: "Contact", href: "#" },
];

function App() {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/games')
      .then(response => response.json())
      .then(data => {
        setGames(data);
        setFilteredGames(data);
      });
  }, []);

  const showPage = (page) => {
    setCurrentPage(page);
  };

  const filterGames = (searchTerm) => {
    const filtered = games.filter(game =>
      game.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredGames(filtered);
  };

  return (
    <div className="App">
      <nav>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src="logo.png" alt="Mamak Store Logo" style={{ height: '55px', marginRight: '20px' }} />
          <div>
            <a href="#" onClick={() => showPage('home')}>Home</a>
            <a href="#" onClick={() => showPage('wishlist')}>Wishlist</a>
            <a href="#" onClick={() => showPage('library')}>Library</a>
            <a href="#" onClick={() => showPage('profile')}>Profile</a>
            <a href="#" onClick={() => showPage('contact')}>Contact</a>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button onClick={() => showPage('cart')} style={{ background: 'none', border: 'none', color: 'white', fontSize: '20px', marginRight: '10px', cursor: 'pointer' }}>🛒</button>
          <button id="theme-toggle" onClick={() => {}} style={{ background: 'none', border: 'none', color: 'white', fontSize: '20px', marginRight: '10px', cursor: 'pointer' }}><i className="fas fa-moon"></i></button>
          <button id="login-btn" onClick={() => showPage('login')}>Login</button>
        </div>
      </nav>

      <div style={{ height: '600px', position: 'relative' }}>
        <GooeyNav
          items={items}
          particleCount={15}
          particleDistances={[90, 10]}
          particleR={100}
          initialActiveIndex={0}
          animationTime={600}
          timeVariance={300}
          colors={[1, 2, 3, 1, 2, 3, 1, 4]}
        />
      </div>

      <div className="container">
        {currentPage === 'home' && (
          <div id="home" className="page">
            <input
              type="text"
              placeholder="Cari game..."
              onChange={(e) => filterGames(e.target.value)}
            />
            <div className="game-grid">
              {filteredGames.map(game => (
                <div key={game.id} className="game-card">
                  <img src={game.img} alt={game.name} />
                  <h3>{game.name}</h3>
                  <p>Rp {game.price || 'Gratis'}</p>
                  <div className="rating">Rating: {game.rating} <span className="stars">{'★'.repeat(Math.floor(game.rating))}</span></div>
                  <button className="modal-btn">❤️ Wishlist</button>
                  <button className="modal-btn">🛒 Cart</button>
                  <button className="modal-btn buy-btn">💰 Buy Now</button>
                  <button onClick={() => {}}>View Details</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentPage === 'login' && (
          <div id="login" className="page login-form">
            <h2>Login</h2>
            <form onSubmit={(e) => { e.preventDefault(); }}>
              <input type="text" placeholder="Username" required />
              <input type="password" placeholder="Password" required />
              <button type="submit">Login</button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '10px' }}>Demo: Username "admin", Password "123"</p>
          </div>
        )}

        {/* Add other pages similarly */}
      </div>
    </div>
  );
}

export default App;
