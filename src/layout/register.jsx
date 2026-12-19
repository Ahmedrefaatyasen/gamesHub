import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Register = ({ onAuthenticated }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validateForm = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (form.name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    }
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (form.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }
    if (!form.confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password.";
    } else if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onAuthenticated();
    navigate("/games");
  };

  return (
    <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-slate-100 px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
      >
        <p className="text-sm font-bold uppercase text-cyan-700">
          Join GamesHub
        </p>
        <h1 className="mt-1 text-3xl font-black text-slate-950">
          Create account
        </h1>
        <div className="mt-6 space-y-4">
          <label className="block text-sm font-bold text-slate-700">
            Name
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-cyan-700"
              type="text"
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby="register-name-error"
            />
            {errors.name && (
              <span
                id="register-name-error"
                className="mt-1 block text-sm font-bold text-rose-600"
              >
                {errors.name}
              </span>
            )}
          </label>
          <label className="block text-sm font-bold text-slate-700">
            Email
            <input
              name="email"
              value={form.email}
              onChange={updateField}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-cyan-700"
              type="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby="register-email-error"
            />
            {errors.email && (
              <span
                id="register-email-error"
                className="mt-1 block text-sm font-bold text-rose-600"
              >
                {errors.email}
              </span>
            )}
          </label>
          <label className="block text-sm font-bold text-slate-700">
            Password
            <input
              name="password"
              value={form.password}
              onChange={updateField}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-cyan-700"
              type="password"
              placeholder="At least 6 characters"
              aria-invalid={Boolean(errors.password)}
              aria-describedby="register-password-error"
            />
            {errors.password && (
              <span
                id="register-password-error"
                className="mt-1 block text-sm font-bold text-rose-600"
              >
                {errors.password}
              </span>
            )}
          </label>
          <label className="block text-sm font-bold text-slate-700">
            Confirm password
            <input
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={updateField}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-cyan-700"
              type="password"
              placeholder="Repeat password"
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby="register-confirm-error"
            />
            {errors.confirmPassword && (
              <span
                id="register-confirm-error"
                className="mt-1 block text-sm font-bold text-rose-600"
              >
                {errors.confirmPassword}
              </span>
            )}
          </label>
        </div>
        <button
          type="submit"
          className="mt-6 w-full rounded-md bg-slate-900 px-4 py-3 font-black text-white hover:bg-slate-800"
        >
          Create account
        </button>
        <p className="mt-5 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/signup"
            className="font-bold text-cyan-700 hover:text-cyan-600"
          >
            Sign in
          </Link>
        </p>
      </form>
    </main>
  );
};

export default Register;
