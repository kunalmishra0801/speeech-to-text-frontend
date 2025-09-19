import { useState } from "react";
import axios from "axios";

function Login({ onLogin, switchToRegister }) {
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    if (!loginForm.email || !loginForm.password) {
      setError("Please fill all fields.");
      return;
    }
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", loginForm);
      onLogin(res.data.user, res.data.token);
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md hover:scale-105 transition-transform">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">🎤 Login</h1>
        
        {error && <div className="bg-red-500 text-white p-2 rounded mb-4 text-center">{error}</div>}
        
        <input
          type="email"
          placeholder="Email"
          value={loginForm.email}
          onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
          className="w-full mb-4 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        />
        <input
          type="password"
          placeholder="Password"
          value={loginForm.password}
          onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
          className="w-full mb-6 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        />
        
        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
        >
          Login
        </button>

        <div className="text-center mt-6">
          <span className="text-gray-600">New here? </span>
          <button
            onClick={switchToRegister}
            className="text-purple-600 font-semibold hover:text-purple-800 hover:underline transition"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
