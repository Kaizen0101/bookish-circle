import { Link } from "react-router-dom";

const AdminMenu = () => {
  return (
    <div className="admin-menu">
      <Link to="/admin-dashboard" className="admin-menu-title">
        <i className="bi bi-columns"></i>
        Tableau de bord
      </Link>
      <ul className="admin-dashboard-list">
        <Link className="admin-menu-link" to="/admin-dashboard/users-table">
          <i className="bi bi-person"></i>
          Utilisateurs
        </Link>
        <Link className="admin-menu-link" to="/admin-dashboard/posts-table">
          <i className="bi bi-file-post"></i>
          Articles
        </Link>
        <Link
          className="admin-menu-link"
          to="/admin-dashboard/categories-table"
        >
          <i className="bi bi-tag-fill"></i>
          Catégories
        </Link>
        <Link className="admin-menu-link" to="/admin-dashboard/comments-table">
          <i className="bi bi-chat-left-text"></i>
          Commentaires
        </Link>
      </ul>
    </div>
  );
};

export default AdminMenu;
