import "../styles/Navbar.css";
import {
  FaHome,
  FaUpload,
  FaUser,
  FaSignInAlt,
  FaCompass,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function Navbar() {

  const navigate = useNavigate();

  function logoutUser() {

    signOut(auth)
      .then(() => {

        alert("Logout Successful ✅");
        navigate("/login");

      })
      .catch((error) => {

        alert(error.message);

      });

  }

  return (
    <nav>

      <h2>AawazIndia 🇮🇳</h2>

      <input
        type="text"
        placeholder="Search on AawazIndia..."
        className="search-box"
      />

      <ul>

        <li>
          <Link to="/">
            <FaHome /> Home
          </Link>
        </li>

        <li>
          <FaCompass /> Explore
        </li>

        <li>
          <FaUpload /> Upload
        </li>

        <li>
          <Link to="/profile">
            <FaUser /> Profile
          </Link>
        </li>

        <li>
          <Link to="/login">
            <FaSignInAlt /> Login
          </Link>
        </li>

        <li onClick={logoutUser} style={{ cursor: "pointer" }}>
          <FaSignOutAlt /> Logout
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;