import { NavLink, Outlet } from "react-router-dom";
import "../styles/main-layout.css";

function MainLayout() {
  return (
    <div className="app-shell">
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        {/* Logo / Brand */}
        <div className="sidebar-header">
          <div className="sidebar-logo-icon">🚀</div>
          <span className="sidebar-logo-text">OptiPack</span>
        </div>

        {/* Navigation items */}
        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " sidebar-link-active" : "")
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/packages"
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " sidebar-link-active" : "")
            }
          >
            Packages
          </NavLink>

          <NavLink
            to="/recommendations"
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " sidebar-link-active" : "")
            }
          >
            Recommendations
          </NavLink>

          <NavLink
            to="/inventory"
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " sidebar-link-active" : "")
            }
          >
            Inventory
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " sidebar-link-active" : "")
            }
          >
            History
          </NavLink>

          <NavLink
            to="/user-profile"
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " sidebar-link-active" : "")
            }
          >
            Users
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " sidebar-link-active" : "")
            }
          >
            Settings
          </NavLink>
        </nav>

        {/* User footer at bottom */}
        <div className="sidebar-footer">
          <div className="sidebar-user-avatar">U</div>
          <div>
            <div className="sidebar-user-name">User Name</div>
            <div className="sidebar-user-email">user@example.com</div>
          </div>
        </div>
      </aside>

      {/* RIGHT MAIN CONTENT */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
