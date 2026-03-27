import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authServices";
import AuthShell from "../components/AuthShell";

const Register = () => {
  const [form, setForm] = useState({
    name:"",
    email:"",
    password:"",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value, });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      alert("Registration Successful");
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };
  return (
    <AuthShell
      title="Create Account"
      subtitle="Set up your workspace and start tracking your tasks in one place."
    >
      <form onSubmit={handleSubmit} className="grid gap-4">
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-slate-700">Name</span>
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            className="input h-12 w-full rounded-2xl border-slate-200 bg-slate-50 text-slate-900 shadow-none focus:border-teal-400 focus:outline-none"
            onChange={handleChange}
          />
        </label>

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
            placeholder="Create a password"
            className="input h-12 w-full rounded-2xl border-slate-200 bg-slate-50 text-slate-900 shadow-none focus:border-teal-400 focus:outline-none"
            onChange={handleChange}
          />
        </label>

        <button className="btn mt-2 h-12 rounded-2xl border-0 bg-slate-950 text-white shadow-none hover:bg-teal-600">
          Register
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link className="font-semibold text-teal-700 hover:text-teal-600" to="/">
          Login here
        </Link>
      </p>
    </AuthShell>
  );
};

export default Register;
