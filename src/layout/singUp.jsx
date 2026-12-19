import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SingUp = ({ onAuthenticated }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!password) {
      nextErrors.password = "Enter your password.";
    } else if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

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
          Welcome back
        </p>
        <h1 className="mt-1 text-3xl font-black text-slate-950">Sign in</h1>
        <div className="mt-6 space-y-4">
          <label className="block text-sm font-bold text-slate-700">
            Email
            <input
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((current) => ({ ...current, email: "" }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby="signin-email-error"
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-cyan-700"
              type="email"
              placeholder="you@example.com"
            />
            {errors.email && (
              <span
                id="signin-email-error"
                className="mt-1 block text-sm font-bold text-rose-600"
              >
                {errors.email}
              </span>
            )}
          </label>
          <label className="block text-sm font-bold text-slate-700">
            Password
            <input
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((current) => ({ ...current, password: "" }));
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby="signin-password-error"
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-cyan-700"
              type="password"
              placeholder="Your password"
            />
            {errors.password && (
              <span
                id="signin-password-error"
                className="mt-1 block text-sm font-bold text-rose-600"
              >
                {errors.password}
              </span>
            )}
          </label>
        </div>
        <button
          type="submit"
          className="mt-6 w-full rounded-md bg-slate-900 px-4 py-3 font-black text-white hover:bg-slate-800"
        >
          Sign in
        </button>
        <p className="mt-5 text-center text-sm text-slate-600">
          New to GamesHub?{" "}
          <Link
            to="/register"
            className="font-bold text-cyan-700 hover:text-cyan-600"
          >
            Create account
          </Link>
        </p>
      </form>
    </main>
  );
};

export default SingUp;
