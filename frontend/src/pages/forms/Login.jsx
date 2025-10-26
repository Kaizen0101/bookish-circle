import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./form.scss";
import { useDispatch } from "react-redux";
import { loginUser } from "../../redux/apiCalls/authApiCall";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  //form Submit Handler
  const formSubmitHundler = (e) => {
    e.preventDefault();
    if (email.trim() === "")
      return toast.error("L'adresse mail est obligatoire");
    if (password.trim() === "")
      return toast.error("Le mot de passe est obligatoire");

    dispatch(loginUser({ email, password }));
  };

  return (
    <section className="form-container">
      <h1 className="form-title"> Se connecter à votre compte</h1>
      <form onSubmit={formSubmitHundler} className="form">
        <div className="form-field">
          <label htmlFor="email" className="form-label">
            Adresse mail
          </label>
          <input
            type="email"
            className="form-input"
            id="email"
            placeholder="Entrer votre adresse mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="password" className="form-label">
            Mot de passe
          </label>
          <input
            type="password"
            className="form-input"
            id="password"
            placeholder="Entrer votre mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="form-btn" type="submit">
          Se connecter
        </button>
      </form>
      <div className="form-footer">
        Mot de passe oublié?
        <Link to="/forgot-password">Mot de passe oublié</Link>
      </div>
    </section>
  );
};

export default Login;
