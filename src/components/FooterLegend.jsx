export default function FooterLegend() {
  return (
    <footer className="bottom-bar">
      <div className="legend-box">
        <strong>Para que te guies amor:</strong>
        <span className="legend-pill">
          <i className="swatch regular" /> Tren en servicio
        </span>
        <span className="legend-pill">
          <i className="swatch ultimo" /> Último tren
        </span>
      </div>

      {/*
       <div className="info-box">
        <span className="info-icon">i</span>
        <span>La información se actualiza automáticamente cada segundo</span>
      </div>
       */}
      
    </footer>
  );
}
