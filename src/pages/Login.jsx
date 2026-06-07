import { Link } from "react-router-dom";
import "../styles/login.css";

function Login() {
  return (
    <div className="login-page">
      <h1>
        Signin to your
        <br />
        PopX account
      </h1>

      <p>
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter email address"
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
        />
      </div>

      <Link to="/account">
        <button className="login-submit">
          Login
        </button>
      </Link>
    </div>
  );
}

export default Login;