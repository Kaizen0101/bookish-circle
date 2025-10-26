import { useState } from "react";
import { toast } from "react-toastify";
import "./form.scss";

const ResetPassword = () => {
  const [password, setPassword] = useState("");

  //Form Submit Handler
  const formSubmitHundler = (e) => {
    e.preventDefault();
    if (password.trim() === "")
      return toast.error("Le mot de passe est obligatoire");

    console.log({ password });
  };

  return (
    <section className="form-container">
      <h1 className="form-title"> Réinitialiser le mot de passe</h1>
      <form onSubmit={formSubmitHundler} className="form">
        <div className="form-field">
          <label htmlFor="password" className="form-label">
            Nouveau mot de passe
          </label>
          <input
            type="password"
            className="form-input"
            id="password"
            placeholder="Entrer votre nouveau mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="form-btn" type="submit">
          Envoyer
        </button>
      </form>
    </section>
  );
};

export default ResetPassword;
