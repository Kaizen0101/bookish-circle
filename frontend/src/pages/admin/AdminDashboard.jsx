import "./admin.scss";
import AdminMain from "./AdminMain";
import AdminMenu from "./AdminMenu";

const AdminDashboard = () => {
  return (
    <section className="admin-dashboard">
      <AdminMenu />
      <AdminMain />
    </section>
  );
};

export default AdminDashboard;
