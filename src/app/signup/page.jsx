
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (password.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!form.terms.checked) {
      alert("Please accept Terms & Conditions");
      return;
    }

    alert("Signup form submitted successfully!");
  };

  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4 py-8">
 <div className="min-h-screen bg-[#0b0d18] flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-[#151827] border border-[#292d42] rounded-2xl p-7 shadow-2xl">

        <div className="text-center mb-7">
          

          <h2 className="text-2xl font-bold text-white mt-5">
            Create Account
          </h2>

          <p className="text-gray-400 text-sm mt-2">
            Join GameOn and start earning rewards!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="fullName"
            type="text"
            placeholder="Full Name"
            required
            className="w-full bg-[#0b0d18] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <input
            name="username"
            type="text"
            placeholder="Username"
            required
            className="w-full bg-[#0b0d18] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            required
            className="w-full bg-[#0b0d18] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            required
            className="w-full bg-[#0b0d18] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <input
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            placeholder="Confirm Password"
            required
            className="w-full bg-[#0b0d18] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <label className="flex items-center gap-2 text-sm text-gray-400">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
              className="accent-purple-600"
            />
            Show passwords
          </label>

          <label className="flex items-start gap-2 text-sm text-gray-400">
            <input
              name="terms"
              type="checkbox"
              className="mt-1 accent-purple-600"
            />
            <span>
              I agree to the Terms & Conditions and Privacy Policy.
            </span>
          </label>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Create Account →
          </button>

        </form>

        <p className="text-center text-gray-400 text-sm mt-6">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-purple-400 hover:text-purple-300 font-semibold"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
    </div>
    </>
   
  );
}
