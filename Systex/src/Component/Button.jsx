import React from "react";

export default function GoogleLoginButton({ onSuccess }) {
  const handleGoogleLogin = async () => {
   const popup = window.open(
  "https://teezines-project.onrender.com/auth/google",  //  correct route
  "googleLogin",
  "width=500,height=600"
);

    const interval = setInterval(() => {
      try {
        if (popup.closed) {
          clearInterval(interval);
        }
      } catch (e) {}
    }, 500);

    window.addEventListener("message", (event) => {
      if (event.origin !== "http://localhost:5000") return;

      onSuccess(event.data);
      popup.close();        //  close popup
      window.location.href = "/home";
    });
  };

  return (
    <button
      onClick={handleGoogleLogin}
      className="w-full border border-gray-300 flex items-center justify-center gap-3 py-3 rounded-lg mb-4 hover:bg-gray-100"
    >
      <img
        src="https://developers.google.com/identity/images/g-logo.png"
        alt="Google Logo"
        className="w-6 h-6"
      />
      <span className="font-semibold text-gray-700">
        Continue with Google
      </span>
    </button>
  );
}
