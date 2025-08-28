export default function Navbar() {
  return (
    <div className="w-full flex justify-between items-center bg-white shadow p-4 rounded-xl">
      <input
        type="text"
        placeholder="Search tasks..."
        className="border rounded-lg px-4 py-2 w-1/3 focus:outline-purple-600"
      />
      <div className="flex items-center gap-4">
        <span className="text-gray-600 font-medium">Hi, Mateen 👋</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="avatar"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </div>
  );
}
