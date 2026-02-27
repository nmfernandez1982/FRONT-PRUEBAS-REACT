import "./Style.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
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
  );
};

export default Footer;