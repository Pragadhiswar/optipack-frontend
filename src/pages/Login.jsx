import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Frontend-only login
    if (!form.email || !form.password) {
      alert("Please enter email and password.");
      return;
    }
    alert("Login successful (frontend demo).");
    navigate("/dashboard");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f7fb" }}>
      <div style={{ background: "#ffffff", padding: "24px 28px", borderRadius: 12, boxShadow: "0 8px 24px rgba(15,23,42,0.12)", width: 360 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Login</h1>
        <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 16 }}>
          Login with your email and password.
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontSize: 13 }}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
              placeholder="Enter your email"
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 13 }}>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "9px 12px",
              borderRadius: 8,
              border: "none",
              background: "#4f46e5",
              color: "#ffffff",
              fontSize: 14,
              cursor: "pointer",
              marginBottom: 8,
            }}
          >
            Login
          </button>
        </form>

        <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>
          <Link to="/forgot-password" style={{ color: "#4f46e5", textDecoration: "none" }}>
            Forgot password?
          </Link>
        </div>

        <div style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>
          New user?{" "}
          <Link to="/signup" style={{ color: "#4f46e5", textDecoration: "none" }}>
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
