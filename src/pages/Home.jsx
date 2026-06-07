import { Link } from "react-router-dom";
import "./../styles/home.css";

function Home() {
  return (
    <div className="home-page">
      <div className="welcome-content">
        <h1>Welcome to PopX</h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <Link to="/register">
          <button className="create-btn">
            Create Account
          </button>
        </Link>

        <Link to="/login">
          <button className="login-btn">
            Already Registered? Login
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;