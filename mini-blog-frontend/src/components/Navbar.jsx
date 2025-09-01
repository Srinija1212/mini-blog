import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", background: "#007bff", color: "white" }}>
      <Link to="/" style={{ marginRight: "15px", color: "white" }}>
        Posts
      </Link>
      {token ? (
        <>
          <Link to="/create" style={{ marginRight: "15px", color: "white" }}>
            Create Post
          </Link>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ marginRight: "15px", color: "white" }}>
            Login
          </Link>
          <Link to="/register" style={{ color: "white" }}>
            Register
          </Link>
        </>
      )}
    </nav>
  );
}
