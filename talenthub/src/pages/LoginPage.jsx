import { useState } from "react";
import { Mail, Lock, User, X, ArrowLeft } from "lucide-react";
import logo from "../assets/logo.png";
import "./LoginPage.css";

export default function LoginPage({ onBack, onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

 const handleSubmit = () => {
  const email = form.email.trim().toLowerCase();
  const password = form.password;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const hrEmailRegex = /^\d{7}@gmail\.com$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

  if (!emailRegex.test(email)) {
    alert("Email must be valid and include @");
    return;
  }

  if (!passwordRegex.test(password)) {
    alert("Password must be at least 8 characters and include uppercase, lowercase, number, and symbol.");
    return;
  }

  const role = hrEmailRegex.test(email) ? "hr" : "user";

  if (onLogin) {
    onLogin({
      name: form.name || email.split("@")[0],
      email,
      role,
    });
  }
};

  return (
    <div className="login-scene">
      <div className="scene-layer layer-one"></div>
      <div className="scene-layer layer-two"></div>
      <div className="scene-layer layer-three"></div>

      <div className={`auth-container ${isRegister ? "active" : ""}`}>
        <button className="back-home" onClick={onBack}>
          <ArrowLeft size={17} />
          Back Home
        </button>

        <button className="login-close" onClick={onBack}>
          <X size={18} />
        </button>

        <div className="form-panel login-panel">
          <img src={logo} alt="TalentFlow" className="login-logo" />
          <h1>Login</h1>
          <p className="auth-desc">
            Access your TalentFlow workspace and manage recruitment efficiently.
          </p>

          <div className="field">
            <label>Email</label>
            <div className="field-box">
              <Mail size={18} />
              <input
                type="email"
                placeholder="hr@gmail.com"
                value={form.email}
                onChange={(e) =>
                  setForm((p) => ({ ...p, email: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="field">
            <label>Password</label>
            <div className="field-box">
              <Lock size={18} />
              <input
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) =>
                  setForm((p) => ({ ...p, password: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
            <span>Forgot Password?</span>
          </div>

          <button className="login-btn" onClick={handleSubmit}>
            Login
          </button>
        </div>

        <div className="form-panel register-panel">
          <img src={logo} alt="TalentFlow" className="login-logo" />
          <h1>Register</h1>
          <p className="auth-desc">
            Create your TalentFlow account and start your hiring journey.
          </p>

          <div className="field">
            <label>Full Name</label>
            <div className="field-box">
              <User size={18} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="field">
            <label>Email</label>
            <div className="field-box">
              <Mail size={18} />
              <input
                type="email"
                placeholder="you@gmail.com"
                value={form.email}
                onChange={(e) =>
                  setForm((p) => ({ ...p, email: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="field">
            <label>Password</label>
            <div className="field-box">
              <Lock size={18} />
              <input
                type="password"
                placeholder="Create a password"
                value={form.password}
                onChange={(e) =>
                  setForm((p) => ({ ...p, password: e.target.value }))
                }
              />
            </div>
          </div>

          <button className="login-btn" onClick={handleSubmit}>
            Create Account
          </button>
        </div>

        <div className="toggle-panel">
          <div className="toggle-content login-message">
            <h2>Hello, Talent!</h2>
            <p>Don’t have an account yet?</p>
            <button onClick={() => setIsRegister(true)}>Register</button>
          </div>

          <div className="toggle-content register-message">
            <h2>Welcome Back!</h2>
            <p>Already have an account?</p>
            <button onClick={() => setIsRegister(false)}>Login</button>
          </div>
        </div>
      </div>
    </div>
  );
}