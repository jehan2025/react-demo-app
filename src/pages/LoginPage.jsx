import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validatePhone, mockLogin } from "../services/auth";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validatePhone(phone);
    if (validationError) return setError(validationError);
    if (!mockLogin(phone)) return setError("Invalid credentials. Try +254712345678");
    setError("");
    login(phone.trim());
    navigate("/");
  };

  return (
    <div className="card login">
      <h1>Login</h1>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="phone">Phone number</label>
        <input
          id="phone"
          type="tel"
          placeholder="+254712345678"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
