import { Link } from "react-router-dom";
import "../styles/register.css";

function Register() {
  return (
    <div className="register-page">
      <h1>
        Create your
        <br />
        PopX account
      </h1>

      <div className="form-group">
        <label>Full Name*</label>
        <input type="text" placeholder="Enter full name" />
      </div>

      <div className="form-group">
        <label>Phone Number*</label>
        <input type="text" placeholder="Enter phone number" />
      </div>

      <div className="form-group">
        <label>Email Address*</label>
        <input type="email" placeholder="Enter email address" />
      </div>

      <div className="form-group">
        <label>Password*</label>
        <input type="password" placeholder="Enter password" />
      </div>

      <div className="form-group">
        <label>Company Name</label>
        <input type="text" placeholder="Enter company name" />
      </div>

      <div className="agency-section">
        <p>Are you an Agency?*</p>

        <div className="radio-group">
          <label>
            <input type="radio" name="agency" />
            Yes
          </label>

          <label>
            <input type="radio" name="agency" />
            No
          </label>
        </div>
      </div>

      <Link to="/account">
        <button className="create-account-btn">
          Create Account
        </button>
      </Link>
    </div>
  );
}

export default Register;