import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, logout } = useAuth();

  return (
    <div className="p-6 bg-[#0f0f0f] text-white rounded-lg">
      <h1 className="text-2xl font-semibold mb-4">Profile</h1>
      <div className="flex items-center gap-4">
        <img
          src={user.avatar}
          alt="avatar"
          className="w-16 h-16 rounded-full"
        />
        <div>
          <p className="font-medium">{user.name}</p>
          <p className="text-gray-400">{user.role}</p>
        </div>
      </div>

      <button
        onClick={logout}
        className="mt-6 px-4 py-2 bg-red-500 rounded hover:bg-red-600"
      >
        Chiqish
      </button>
    </div>
  );
}
