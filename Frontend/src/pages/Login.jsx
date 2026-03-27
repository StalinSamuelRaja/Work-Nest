import { useState } from "react";
import { loginUser } from "../services/authServices.js";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await loginUser(form);
      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <AuthShell
      title="Login to WorkNest"
      subtitle="Sign in to continue managing your tasks and priorities."
    >
      <form onSubmit={handleSubmit} className="grid gap-4">
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-slate-700">Email</span>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            className="input h-12 w-full rounded-2xl border-slate-200 bg-slate-50 text-slate-900 shadow-none focus:border-teal-400 focus:outline-none"
            onChange={handleChange}
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-semibold text-slate-700">Password</span>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            className="input h-12 w-full rounded-2xl border-slate-200 bg-slate-50 text-slate-900 shadow-none focus:border-teal-400 focus:outline-none"
            onChange={handleChange}
          />
        </label>

        <button className="btn mt-2 h-12 rounded-2xl border-0 bg-slate-950 text-white shadow-none hover:bg-teal-600">
          Login
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        New here?{" "}
        <Link className="font-semibold text-teal-700 hover:text-teal-600" to="/register">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
};

export default Login;
