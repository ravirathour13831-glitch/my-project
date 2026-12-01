import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [shows, setShows] = useState([]);
  const [search, setSearch] = useState("girls");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch(`https://api.tvmaze.com/search/shows?q=${search}`)
      .then((res) => res.json())
      .then((data) => setShows(data));
  }, [search]);

  return (
    <div className="main-bg">
      <h1 className="logo">🔥 CRAZY<span>SHOWS</span> 🔥</h1>

      <input
        className="crazy-search"
        placeholder="🔍 Koi bhi show likho..."
        onChange={(e) => setSearch(e.target.value || "girls")}
      />

      <div className="grid">
        {shows.map((item) => (
          <div className="card" key={item.show.id}>
            <div className="img-box">
              {item.show.image ? <img src={item.show.image.medium} /> : <div className="no-img">No Image</div>}
              <div className="rating">⭐ {item.show.rating?.average || "N/A"}</div>
            </div>
            <h3>{item.show.name}</h3>
            <button className="crazy-btn" onClick={() => setSelected(item.show)}>
              ▶ Trailer Dekho
            </button>
          </div>
        ))}
      </div>

      {/* Trailer Popup */}
      {selected && (
        <div className="popup" onClick={() => setSelected(null)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>❌ Band Karo</button>
            <h2>{selected.name} - Trailer</h2>
            <iframe
              width="100%"
              height="350"
              src={`https://www.youtube.com/embed?search_query=${selected.name} official trailer`}
              title="trailer"
              allowFullScreen
              style={{ borderRadius: 15, border: "none", marginTop: 10 }}
            ></iframe>
            <p style={{ marginTop: 10, opacity: 0.8 }}>
              Poora show yahan nahi chalega bhai, ye Trailer hai. Poora show dekhne ke liye:
            </p>
            <a
              href={`https://www.google.com/search?q=watch ${selected.name} online`}
              target="_blank"
              rel="noreferrer"
              className="crazy-btn"
              style={{ display: "block", textAlign: "center", marginTop: 10, textDecoration: "none" }}
            >
              Official App Pe Dekho →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
export default App;