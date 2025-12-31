import "../styles/signup.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(""); // inline message

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const isStrongPassword = (pass) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      pass
    );
  };

  const handleSignup = () => {
    setMessage(""); // reset message

    if (!fullName || !email || !password || !confirmPassword) {
      setMessage("Please fill all fields");
      return;
    }

    if (!validateEmail(email)) {
      setMessage("Invalid email format");
      return;
    }

    if (!isStrongPassword(password)) {
      setMessage(
        "Password must be 8+ chars with uppercase, lowercase, number & special char"
      );
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    const userData = {
      fullName,
      email,
      password,
    };

    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("currentUser", JSON.stringify(userData));

    setMessage("Account created successfully!");
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000); // message show hone ke baad redirect
  };

  return (
    <div className="signup-container">
      <div className="left-side">
        <h1>Join the community of creators and innovators</h1>
      </div>

      <div className="right-side">
        <div className="signup-box">
          <h2>Signup</h2>

          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button className="signup-btn" onClick={handleSignup}>
            Create Account
          </button>

          {message && <p className="message">{message}</p>}

          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
