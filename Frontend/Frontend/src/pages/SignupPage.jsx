import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/authContext";

export default function SignupPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (pass) => {
    if (pass.length < 8) return "Min 8 characters required.";
    if (!/[A-Z]/.test(pass)) return "At least 1 uppercase letter required.";
    if (!/[0-9]/.test(pass)) return "At least 1 number required.";
    return null;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email.");
      return;
    }

    const passError = validatePassword(formData.password);
    if (passError) {
      setError(passError);
      return;
    }

    setLoading(true);
    try {
      await register(formData);
      navigate("/login");
    } catch (err) {
      setError(err || "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
      <div className="max-w-md w-full space-y-8 p-10 bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 transition-all duration-300">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white tracking-tight">
            Join the Fleet
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Create an account to start renting
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-4" onSubmit={handleSignup}>
          <div className="grid grid-cols-2 gap-4">
            <input
              name="firstName"
              placeholder="First Name"
              required
              className="px-4 py-3 rounded-xl border border-gray-700 bg-gray-800 text-white focus:ring-2 focus:ring-accent outline-none text-sm"
              onChange={handleChange}
            />
            <input
              name="lastName"
              placeholder="Last Name"
              className="px-4 py-3 rounded-xl border border-gray-700 bg-gray-800 text-white focus:ring-2 focus:ring-accent outline-none text-sm"
              onChange={handleChange}
            />
          </div>
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-gray-800 text-white focus:ring-2 focus:ring-accent outline-none text-sm"
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-gray-800 text-white focus:ring-2 focus:ring-accent outline-none text-sm"
            onChange={handleChange}
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-4 font-bold rounded-xl text-black bg-accent hover:bg-yellow-400 transform transition active:scale-95 ${loading ? 'opacity-50' : ''}`}
          >
            {loading ? "Creating account..." : "Register Now"}
          </button>

          <p className="text-center text-sm text-gray-400 mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-accent hover:underline decoration-2">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}