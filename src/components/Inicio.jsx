import "./Style.css";
import { Link } from "react-router-dom";


const Inicio = () => {
  const year = new Date().getFullYear();
  return (
    <>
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
              src="assets/img/navbar/logo_navbar.svg"
              alt="Logo de la Ciudad autónoma de Buenos Aires"
            />

            <span className="navbar-platform-name">
              Test | GODD
            </span>
          </a>

        <Link to="/login" className="btn-google-login">
          <svg
            className="google-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            width="18"
            height="18"
          >
            <defs>
              <path
                id="A"
                d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 11.8 2 2 11.8 2 24s9.8 22 22 22c11 0 21-8 21-22 0-1.3-.2-2.7-.5-4z"
              />
            </defs>

            <clipPath id="B">
              <use href="#A" />
            </clipPath>

            <g transform="matrix(.727273 0 0 .727273 -.954545 -1.45455)">
              <path
                d="M0 37V11l17 13z"
                clipPath="url(#B)"
                fill="#fbbc05"
              />
              <path
                d="M0 11l17 13 7-6.1L48 14V0H0z"
                clipPath="url(#B)"
                fill="#ea4335"
              />
              <path
                d="M0 37l30-23 7.9 1L48 0v48H0z"
                clipPath="url(#B)"
                fill="#34a853"
              />
              <path
                d="M48 48L17 24l-4-3 35-10z"
                clipPath="url(#B)"
                fill="#4285f4"
              />
            </g>
          </svg>

          {/* Texto */}
          <span>Login</span>

        </Link>

        </nav>
      </div>
    </header>

    <main className="container-caba main-container-caba welcome-container">
      
      <div className="welcome-grid">

        {/* Imagen izquierda */}
        <div className="welcome-image-container">
          <img
            src="/assets/img/main/imagen_central.jpg"
            alt="Imagen de bienvenida"
            className="welcome-image"
          />
        </div>

        {/* Texto derecha */}
        <div className="welcome-text-container">
          <h1 className="welcome-title">
            Test | GODD
          </h1>
          <p className="welcome-text">
                Sistema de Pruebas para desarrollos de la GODD          
          </p>
        </div>

      </div>

      </main>

<footer className="bg-footer">
      <div className="footer-caba container-caba">
        {/* Primer bloque */}
        <div className="container-footer">
          <div>
            <img
              src="/assets/img/footer/logo-footer-princ.svg"
              alt="Logo principal"
              className="logo-princ-footer"
            />

            <h6 className="text-social-media">Nuestras redes</h6>
          </div>

          <div>
            <ul className="list-social-media">
              {/* Facebook */}
              <li className="list-item-social-media">
                <a
                  className="list-link-social-media"
                  href="https://www.facebook.com/EducacionBA"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="/assets/img/footer/redes/facebook-icon.svg"
                    alt="Facebook"
                    className="list-img-social-media"
                  />

                  <span className="item-name-social-media">Facebook</span>
                </a>
              </li>

              {/* Twitter */}
              <li className="list-item-social-media">
                <a
                  className="list-link-social-media"
                  href="https://twitter.com/EducacionBA"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="/assets/img/footer/redes/twitter-icon.svg"
                    alt="Twitter"
                    className="list-img-social-media"
                  />

                  <span className="item-name-social-media">Twitter</span>
                </a>
              </li>

              {/* Instagram */}
              <li className="list-item-social-media">
                <a
                  className="list-link-social-media"
                  href="https://www.instagram.com/educacionbA/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="/assets/img/footer/redes/instagram-icon.svg"
                    alt="Instagram"
                    className="list-img-social-media"
                  />

                  <span className="item-name-social-media">Instagram</span>
                </a>
              </li>

              {/* Youtube */}
              <li className="list-item-social-media">
                <a
                  className="list-link-social-media"
                  href="https://www.youtube.com/@educacionBA/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="/assets/img/footer/redes/youtube-icon.svg"
                    alt="Youtube"
                    className="list-img-social-media"
                  />

                  <span className="item-name-social-media">Youtube</span>
                </a>
              </li>

              {/* WhatsApp */}
              <li className="list-item-social-media">
                <a
                  className="list-link-social-media"
                  href="https://api.whatsapp.com/send/?phone=5491150500147"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="/assets/img/footer/redes/whatsapp-icon.svg"
                    alt="WhatsApp"
                    className="list-img-social-media"
                  />

                  <span className="item-name-social-media">WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="hr-style" />

        {/* Segundo bloque */}
        <div className="container-sec-footer">
          <div className="container-logo-sec">
            <img
              src="/assets/img/footer/logo-footer-sec.svg"
              alt="Logo CABA"
              className="logo-footer-sec"
            />
          </div>

          <div className="list-persons divisor">
            <div className="list-person-pr">
              <p className="list-person-job">Ministerio de Educación</p>
              <p className="list-person-name">Mercedes Miguel</p>
            </div>

            <div className="list-person-px list-person-divisor">
              <p className="list-person-job">
                Subsecretaría de <br />
                Tecnología Educativa
              </p>

              <p className="list-person-name">Ignacio Sanguinetti</p>
            </div>

            <div className="list-person-pl list-person-divisor">
              <p className="list-person-job">
                Dirección General de Proyectos <br />
                y Tecnología Educativa
              </p>

              <p className="list-person-name">Mariano Pérez Alfaro</p>
            </div>
          </div>
        </div>

        <hr className="hr-style" />

        {/* Copyright */}
        <div className="container-copyright">
          <div className="container-img-copyright">
            <img
              src="/assets/img/footer/logo-footer-mobile.svg"
              alt="Logo mobile"
            />

            <img
              src="/assets/img/footer/logo-footer-princ.svg"
              alt="Logo principal"
            />
          </div>

          <p className="text-copyright">
            Todos los derechos reservados © {year} Dirección General de Proyectos y
            Tecnología Educativa
          </p>
        </div>
      </div>
    </footer>




      








</>


  );
}

export default Inicio;