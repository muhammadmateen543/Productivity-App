import React from "react";

export default function ProfilePage() {
  // Replace with real logout logic (clear token, redirect, etc.)
  const handleLogout = () => {
    localStorage.removeItem("token"); // example if you use token storage
    window.location.href = "/login";  // redirect to login page
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Profile</h1>

      <div className="max-w-lg bg-white/10 p-6 rounded-2xl shadow">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <div className="p-2 bg-white/5 rounded">User</div>
          </div>

          <div>
            <label className="text-sm font-medium">Email</label>
            <div className="p-2 bg-white/5 rounded">user@example.com</div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="mt-6 w-full py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
