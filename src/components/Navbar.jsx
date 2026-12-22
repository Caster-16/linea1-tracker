export default function Navbar() {
  return (
    <nav className="top-navbar">
      <div className="brand-group">
        {/*<span className="metro-logo">M</span>*/}
        <div className="brand-text">
          <strong>Trenes</strong>
          <span></span>
        </div>
        <span className="nav-divider" />
        <span className="line-name">Itinerario de trenes Linea 1</span>
      </div>
      <div className="live-indicator">
        {/*<span className="live-dot" />*/}
        <span>Angela Mendoza ❤️ </span>
      </div>
    </nav>
  );
}
