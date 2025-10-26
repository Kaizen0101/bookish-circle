import { Link } from "react-router-dom";
import "./sidemenu.scss";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCategories } from "../../redux/apiCalls/categoryApiCall";

const Sidemenu = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.category);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className="sidemenu">
      <h5 className="sidemenu-title">CATÉGORIES</h5>
      <ul className="sidemenu-links">
        {categories.map((category) => (
          <Link
            className="sidemenu-link"
            key={category._id}
            to={`/posts/categories/${category.title}`}
          >
            {category.title}
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default Sidemenu;
