import "./Style.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header-caba">
      <div className="pos-relative container-caba">
        <nav className="navbar-caba navbar-flex">
          
          {/* Logo + nombre */}
          <a
            href="index.html"
            className="center-vertically-items"
            aria-label="Logo de la Ciudad autónoma de Buenos Aires y el logo de la aplicación de la Ciudad de Buenos Aires 'Evaluación Docente'"
          >
            <img
              className="navbar-logo"
              src="/assets/img/navbar/logo_navbar.svg"
              alt="Logo de la Ciudad autónoma de Buenos Aires"
            />

            <span className="navbar-platform-name">
              Test | GODD
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;