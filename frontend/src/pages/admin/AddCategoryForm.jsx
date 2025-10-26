import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { createCategory } from "../../redux/apiCalls/categoryApiCall";

const AddCategoryForm = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");

  // Form Submit Handler
  const formSubmitHandler = (e) => {
    e.preventDefault();
    if (title.trim() === "") return toast.error("Le titre de la catégorie est requis.");

    dispatch(createCategory({ title }));
    setTitle("");
  };

  return (
    <div className="add-category">
      <h6 className="add-category-title">Ajouter une nouvelle catégorie</h6>
      <form onSubmit={formSubmitHandler}>
        <div className="add-category-form-group">
          <label htmlFor="title">Titre de la catégorie</label>
          <input
            type="text"
            id="title"
            placeholder="Entrez le titre de la catégorie"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <button className="add-category-btn" type="submit">
          Ajouter
        </button>
      </form>
    </div>
  );
};

export default AddCategoryForm;
