export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">

        <div className="logo">
          Cu<span>dobe</span>
        </div>

        <nav className="nav">
          <a href="#">
                <span className="nav-icon">📦</span>
                Product
            </a>

            <a href="#">
                <span className="nav-icon">🌐</span>
                Network
            </a>

            <a href="#">
                <span className="nav-icon">🔐</span>
                Compliance
            </a>
          <button className="cta-btn">Launch App</button>
        </nav>

      </div>
    </header>
  );
}
