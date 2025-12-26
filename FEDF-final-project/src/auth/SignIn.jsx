// SignIn.jsx
import React, { useState } from "react";

// 🔒 Hardcoded users (not shown in UI)
// Admin:    admin@gmail.com     / admin@123
// Nikhil:   nikhil@gmail.com    / nikhil@123
// Surya:    surya@gmail.com     / surya@123
// Rakshith: rakshith@gmail.com  / rakshith@123
const USERS = [
  {
    name: "Admin",
    email: "admin@gmail.com",
    password: "admin@123",
    role: "admin",
  },
  {
    name: "Nikhil",
    email: "nikhil@gmail.com",
    password: "nikhil@123",
    role: "user",
  },
  {
    name: "Surya",
    email: "surya@gmail.com",
    password: "surya@123",
    role: "user",
  },
  {
    name: "Rakshith",
    email: "rakshith@gmail.com",
    password: "rakshith@123",
    role: "user",
  },
];

// props:
// - onGoToSignup(): switch to signup screen
// - onSuccess(user): when login succeeds (after OTP)
const SignIn = ({ onGoToSignup, onSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // OTP-related state
  const [showOtp, setShowOtp] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [pendingUser, setPendingUser] = useState(null);

  // Step 1: validate email + password
  const handleSignin = (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    const foundUser = USERS.find(
      (u) =>
        u.email.toLowerCase() === trimmedEmail &&
        u.password === trimmedPassword
    );

    if (!foundUser) {
      alert("❌ Invalid email or password");
      return;
    }

    // Generate OTP (6 digit)
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setOtpCode(code);
    setPendingUser(foundUser);
    setShowOtp(true);
    setEnteredOtp("");

    // In real app you would send this via email/SMS.
    // For demo we display it on screen instead of console.
    // console.log("Generated OTP:", code);

    alert("✅ Credentials verified. An OTP has been generated.");
  };

  // Step 2: verify OTP
  const handleVerifyOtp = () => {
    if (!pendingUser) {
      alert("Something went wrong. Please login again.");
      setShowOtp(false);
      setOtpCode("");
      setEnteredOtp("");
      return;
    }

    if (enteredOtp.trim() !== otpCode) {
      alert("❌ Wrong OTP! Try again.");
      setEnteredOtp("");
      return;
    }

    // OTP correct → final success
    alert("🎉 Login successful");

    if (onSuccess) {
      onSuccess({
        name: pendingUser.name,
        email: pendingUser.email,
        role: pendingUser.role,
      });
    }

    // Reset all state
    setEmail("");
    setPassword("");
    setShowOtp(false);
    setOtpCode("");
    setEnteredOtp("");
    setPendingUser(null);
  };

  // Helper: go back to login screen from OTP
  const handleBackToLogin = () => {
    setShowOtp(false);
    setOtpCode("");
    setEnteredOtp("");
    setPendingUser(null);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.left}>
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/login-access-protection-illustration-svg-download-png-4500319.png"
            alt="signin illustration"
            style={styles.image}
          />
        </div>

        <div style={styles.right}>
          <h1 style={styles.logo}>synergy</h1>

          {!showOtp ? (
            <>
              <h2 style={styles.title}>sign in to your account</h2>

              <form onSubmit={handleSignin} style={styles.form}>
                <input
                  type="email"
                  placeholder="Enter your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={styles.input}
                />

                <input
                  type="password"
                  placeholder="Enter your Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={styles.input}
                />

                <button type="submit" style={styles.button}>
                  sign in
                </button>
              </form>

              <p style={styles.text}>
                don’t have an account?{" "}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onGoToSignup) onGoToSignup();
                  }}
                  style={styles.link}
                >
                  sign up
                </a>
              </p>
            </>
          ) : (
            <>
              <h2 style={styles.title}>enter verification code</h2>

              {/* For demo: show OTP visibly. In real app this would be only in email/SMS. */}
              <h3
                style={{
                  textAlign: "center",
                  letterSpacing: "4px",
                  marginBottom: "20px",
                }}
              >
                🔐 {otpCode}
              </h3>

              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                style={styles.input}
              />

              <button onClick={handleVerifyOtp} style={styles.button}>
                verify
              </button>

              <button
                onClick={handleBackToLogin}
                style={{ ...styles.button, marginTop: "10px", background: "#6c757d" }}
              >
                ⬅ back to login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignIn;

// styles unchanged
const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f0f2f5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
  },
  container: {
    display: "flex",
    backgroundColor: "#fff",
    borderRadius: "15px",
    overflow: "hidden",
    width: "85%",
    maxWidth: "1100px",
    minHeight: "650px",
  },
  left: {
    flex: 1,
    background: "linear-gradient(135deg, #6a82fb, #fc5c7d)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "85%",
    height: "auto",
    maxWidth: "400px",
  },
  right: {
    flex: 1,
    padding: "60px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  logo: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "2em",
    color: "#333",
    textTransform: "lowercase",
  },
  title: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#333",
    fontSize: "1.4em",
    textTransform: "lowercase",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px 16px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "1.05em",
  },
  button: {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "14px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1.1em",
    marginTop: "5px",
  },
  text: {
    textAlign: "center",
    marginTop: "25px",
    color: "#555",
    fontSize: "1em",
    textTransform: "lowercase",
  },
  link: {
    color: "#007bff",
    textDecoration: "none",
  },
};
