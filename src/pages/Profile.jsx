import { useNavigate } from 'react-router-dom';
import { LogOut, Camera, Calendar } from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();

  const user = {
    first_name: 'Olimbek',
    last_name: 'Olimov',
    role: 'Manager',
    email: 'usern88@mail.ru',
    created_at: 'Invalid Date',
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* ===== TOP CARD ===== */}
        <div className="bg-white rounded-2xl border p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-16 h-16 rounded-full border flex items-center justify-center">
                <span className="text-2xl font-bold">{user.first_name[0]}</span>
              </div>

              <div className="absolute -bottom-1 -right-1 bg-white border rounded-full p-1">
                <Camera size={14} />
              </div>
            </div>

            {/* Date */}
            <div className="flex items-center gap-2 text-gray-700">
              <Calendar size={18} />
              <span className="text-sm">Qo‘shilgan: {user.created_at}</span>
            </div>
          </div>

          {/* Status */}
          <div className="w-5 h-5 bg-red-600 rounded-md" />
        </div>

        {/* ===== PROFILE INFO ===== */}
        <div className="bg-white rounded-2xl border p-6">
          <h2 className="text-xl font-semibold mb-1">Profil ma'lumotlari</h2>
          <p className="text-gray-500 mb-6">
            Shaxsiy ma'lumotlaringizni ko‘rishingiz mumkin.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2">Ism</label>
              <input
                disabled
                value={user.first_name}
                className="w-full border rounded-lg px-4 py-3 bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Familiya</label>
              <input
                disabled
                value={user.last_name}
                className="w-full border rounded-lg px-4 py-3 bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Email</label>
              <input
                disabled
                value={user.email}
                className="w-full border rounded-lg px-4 py-3 bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Rol</label>
              <input
                disabled
                value={user.role}
                className="w-full border rounded-lg px-4 py-3 bg-gray-100"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center mt-6">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
            >
              <LogOut size={18} />
              Chiqish
            </button>

            <div className="flex gap-3">
              <button className="px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-800">
                Parolni o‘zgartirish
              </button>
              <button className="px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-800">
                O‘zgartirish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
