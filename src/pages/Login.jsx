import "../styles/login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isReset, setIsReset] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const isStrongPassword = (pass) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      pass
    );
  };

  const handleLogin = () => {
    setMessage("");

    if (!email || !password) {
      setMessage("Please fill all fields");
      return;
    }

    if (!validateEmail(email)) {
      setMessage("Invalid email format");
      return;
    }

    let savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      const newUser = { email, password };
      localStorage.setItem("user", JSON.stringify(newUser));
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard");
      return;
    }

    if (savedUser.email !== email || savedUser.password !== password) {
      setMessage("Email or password is incorrect");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(savedUser));
    localStorage.setItem("isLoggedIn", "true");
    navigate("/dashboard");
  };

  const handleResetPassword = () => {
    setMessage("");

    if (!email || !newPassword) {
      setMessage("Please fill all fields");
      return;
    }

    if (!isStrongPassword(newPassword)) {
      setMessage(
        "Password must be 8+ chars with uppercase, lowercase, number & special char"
      );
      return;
    }

    let savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      setMessage("No user found, please signup first");
      return;
    }

    if (savedUser.email !== email) {
      setMessage("Email not matched");
      return;
    }

    savedUser.password = newPassword;
    localStorage.setItem("user", JSON.stringify(savedUser));

    setMessage("Password updated successfully");
    setIsReset(false);
    setPassword("");
    setNewPassword("");
  };

  return (
    <div className="login-container">
      <div className="left-side">
        <h1>Every big idea starts with a small step</h1>
      </div>

      <div className="right-side">
        <div className="login-box">
          <h2>{isReset ? "Reset Password" : "Login"}</h2>

          {!isReset ? (
            <>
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

              <button className="login-Btn" onClick={handleLogin}>
                Login
              </button>

              <p
                className="forgot-password"
                onClick={() => {
                  setMessage("");
                  setIsReset(true);
                }}
                style={{ cursor: "pointer", color: "blue" }}
              >
                Forgot Password?
              </p>

              <p>
                Don't have an account?{" "}
                <span
                  style={{ color: "blue", cursor: "pointer" }}
                  onClick={() => navigate("/signup")}
                >
                  Signup
                </span>
              </p>
            </>
          ) : (
            <>
              <input
                type="email"
                placeholder="Enter registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />

              <button className="login-Btn" onClick={handleResetPassword}>
                Reset Password
              </button>

              <p
                className="forgot-password"
                onClick={() => {
                  setIsReset(false);
                  setMessage("");
                }}
                style={{ cursor: "pointer", color: "blue" }}
              >
                Back to Login
              </p>
            </>
          )}

          {message && <p className="message">{message}</p>}
        </div>
      </div>
    </div>
  );
}
