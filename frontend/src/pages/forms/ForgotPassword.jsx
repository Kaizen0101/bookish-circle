import { useState } from "react";
import { toast } from "react-toastify";
import "./form.scss";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  //form Submit Handler
  const formSubmitHundler = (e) => {
    e.preventDefault();
    if (email.trim() === "")
      return toast.error("L'adresse mail est obligatoire");

    console.log({ email });
  };

  return (
    <section className="form-container">
      <h1 className="form-title"> Mot de passe oublié </h1>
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

        <button className="form-btn" type="submit">
          Envoyer
        </button>
      </form>
    </section>
  );
};

export default ForgotPassword;
