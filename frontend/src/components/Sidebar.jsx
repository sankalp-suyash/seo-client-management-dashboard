import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiUsers,
  FiSearch,
  FiCheckSquare,
  FiTrendingUp,
} from "react-icons/fi";

const links = [
  { path: "/", label: "Dashboard", icon: FiGrid },
  { path: "/clients", label: "Clients", icon: FiUsers },
  { path: "/keywords", label: "Keywords", icon: FiSearch },
  { path: "/tasks", label: "SEO Tasks", icon: FiCheckSquare },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <FiTrendingUp />
        <span>SEO Manager</span>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        {links.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        SEO Client Management
      </div>
    </aside>
  );
}