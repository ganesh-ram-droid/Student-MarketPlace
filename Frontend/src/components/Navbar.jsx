import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <Link className="brand" to="/">
          Student Marketplace
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          {user && <NavLink to="/add-product">Add Product</NavLink>}
          {user && <NavLink to="/my-listings">My Listings</NavLink>}
        </nav>

        <div className="auth-actions">
          {user ? (
            <>
              <span className="hello">Hi, {user.name}</span>
              <button onClick={logout} className="btn btn-outline" type="button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
