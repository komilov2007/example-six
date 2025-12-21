import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AOS from 'aos';
import 'aos/dist/aos.css';
import toast from 'react-hot-toast';

AOS.init();

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!email || !password) return;

    setLoading(true);
    try {
      const ok = await login(email, password);
      setLoading(false);

      if (ok) {
        toast.success('Muvaffaqiyatli tizimga kirdingiz');
        navigate('index ');
      } else {
        toast.error('Email yoki parol noto‘g‘ri');
      }
    } catch (error) {
      setLoading(false);
      toast.error('Server bilan bog‘lanishda xatolik yuz berdi');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div
        data-aos="fade-up"
        className="bg-white shadow-lg rounded-3xl w-[400px] p-10"
      >
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">
          Xush kelibsiz
        </h2>
        <p className="text-gray-500 text-center mb-8">
          Hisobingizga kirish uchun email va parolni kiriting
        </p>

        {/* ===== EMAIL ===== */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-700 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            placeholder="Email kiriting"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* ===== PASSWORD ===== */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-700 font-medium">Parol</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            placeholder="Parol kiriting"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* ===== LOGIN BUTTON ===== */}
        <button
          onClick={handleSubmit}
          disabled={loading || !email || !password}
          className={`w-full py-3 rounded-xl font-semibold transition-colors ${
            loading
              ? 'bg-gray-400 cursor-not-allowed text-gray-700'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {loading ? 'Yuklanmoqda...' : 'Kirish'}
        </button>
      </div>
    </div>
  );
}
