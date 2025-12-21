import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // agar token / user saqlangan bo‘lsa
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // login sahifaga qaytish
    navigate("/login", { replace: true });
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Profil</h1>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow space-y-3">
        <p>
          <strong>Ism:</strong> Olimbek Olimov
        </p>
        <p>
          <strong>Lavozim:</strong> Manager
        </p>
        <p>
          <strong>Email:</strong> usern88@mail.ru
        </p>
      </div>

      {/* CHIQISH */}
      <button
        onClick={handleLogout}
        className="mt-6 flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
      >
        <LogOut size={18} />
        Chiqish
      </button>
    </div>
  );
}
