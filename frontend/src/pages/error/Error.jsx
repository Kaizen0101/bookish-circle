import { Link } from "react-router-dom";
import "./error.scss";
const Error = () => {
  return (
    <section className="error">
      <div className="error-title">404</div>
      <h1 className="error-text">Page introuvable</h1>
      <Link className="error-link" to="/">
        Aller à la page d'accueil
      </Link>
    </section>
  );
};

export default Error;
