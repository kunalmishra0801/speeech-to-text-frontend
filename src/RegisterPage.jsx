import { useState } from "react";
import axios from "axios";

function Register({ onRegister, switchToLogin }) {
  const [registerForm, setRegisterForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async () => {
    setError("");
    setSuccess("");
    if (!registerForm.username || !registerForm.email || !registerForm.password) {
      setError("Please fill all fields.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", registerForm);
      setSuccess("Registered successfully! Please login.");
      setRegisterForm({ username: "", email: "", password: "" });
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md hover:scale-105 transition-transform">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">📝 Register</h1>

        {error && <div className="bg-red-500 text-white p-2 rounded mb-4 text-center">{error}</div>}
        {success && <div className="bg-green-500 text-white p-2 rounded mb-4 text-center">{success}</div>}

        <input
          type="text"
          placeholder="Username"
          value={registerForm.username}
          onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
          className="w-full mb-4 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        />
        <input
          type="email"
          placeholder="Email"
          value={registerForm.email}
          onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
          className="w-full mb-4 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        />
        <input
          type="password"
          placeholder="Password"
          value={registerForm.password}
          onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
          className="w-full mb-6 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        />

        <button
          onClick={handleRegister}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
        >
          Register
        </button>

        <div className="text-center mt-6">
          <span className="text-gray-600">Already have an account? </span>
          <button
            onClick={switchToLogin}
            className="text-purple-600 font-semibold hover:text-purple-800 hover:underline transition"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;
