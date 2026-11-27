import { useState } from "react";
import React from "react";
import GoogleLoginButton from "../../Component/Button";

export default function Login() {
  const [user, setUser] = useState(null);

  const handleGoogleSuccess = (data) => {
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Welcome Back
        </h1>

        <p className="text-center text-gray-600 mb-4">
          Login to continue
        </p>

        {/* Google Button */}
        <GoogleLoginButton onSuccess={handleGoogleSuccess} />

        <div className="flex items-center my-6">
          <div className="border-t border-gray-300"></div>
          <span className="mx-3 text-gray-500">or</span>
          <div className="border-t border-gray-300"></div>
        </div>

        {/* Normal Login Fields (optional) */}
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-blue-500"
        />

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold">
          Login
        </button>

        {user && (
          <div className="mt-6 bg-green-100 p-4 rounded-lg">
            <p className="text-green-800 font-semibold">
              Logged in as: {user.username || user.email}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
