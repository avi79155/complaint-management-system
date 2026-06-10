import { Link } from "react-router-dom";

function Navbar() {
    const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  alert("Logged Out");
};
  return (

    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">

        <Link className="navbar-brand" to="/">
          Complaint Management
        </Link>

        <div className="navbar-nav ms-auto">
          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/add-complaint">
            Add Complaint
          </Link>

          <Link
  className="nav-link" to="/my-complaints">
  My Complaints
        </Link>

          <Link className="nav-link" to="/admin">
            Admin
          </Link>

          <Link className="nav-link" to="/login">
            Login
          </Link>
          <button
  className="btn btn-danger ms-2"
  onClick={handleLogout}
>
  Logout
</button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;