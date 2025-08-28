import React, { useState } from "react";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const handleSave = () => {
    // Replace with backend save logic
    alert("✅ Settings saved successfully!");
  };

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100">
      {/* Page Title */}
      <h1 className="text-3xl font-extrabold mb-8 text-center">
        ⚙️ Settings
      </h1>

      <div className="max-w-3xl mx-auto space-y-8">
        {/* Account Settings */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/10 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-6">🔐 Account Settings</h2>

          <div className="grid gap-5">
            <div>
              <label className="block text-sm font-medium mb-1">
                New Password
              </label>
              <input
                type="password"
                placeholder="Enter new password"
                className="w-full p-3 rounded-xl bg-gray-900/60 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm new password"
                className="w-full p-3 rounded-xl bg-gray-900/60 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/10 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-6">🎛 Preferences</h2>

          <div className="flex items-center justify-between py-3 border-b border-gray-700/40">
            <span className="text-sm font-medium">Dark Mode</span>
            <label className="inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-600 peer-checked:bg-blue-500 rounded-full relative transition">
                <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition ${darkMode ? "translate-x-5" : ""}`} />
              </div>
            </label>
          </div>

          <div className="flex items-center justify-between py-3">
            <span className="text-sm font-medium">Enable Notifications</span>
            <label className="inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-600 peer-checked:bg-blue-500 rounded-full relative transition">
                <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition ${notifications ? "translate-x-5" : ""}`} />
              </div>
            </label>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full py-3 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 active:scale-95 transition"
        >
          💾 Save Changes
        </button>
      </div>
    </div>
  );
}
