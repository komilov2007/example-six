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
    setLoading(true);
    const ok = await login(email, password);
    setLoading(false);

    if (ok) {
      toast.success('Muvaffaqiyatli tizimga kirdingiz');
      navigate('/');
    } else {
      toast.error('Email yoki parol noto‘g‘ri');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div
        data-aos="zoom-in"
        className="bg-blue-600 p-8 rounded-2xl w-[580px] shadow-xl"
      >
        <h2 className="text-2xl font-bold text-white text-center mb-2">
          Xush kelibsiz
        </h2>
        <p className="text-white text-center mb-6">
          Hisobingizga kirish uchun email va parolni kiriting
        </p>

        <label className=" text-white">Email</label>
        <input
          type="email"
          className="w-full text-white p-3 mb-4 rounded bg-[#1b1b1b] border border-gray-700"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email kiriting"
          disabled={loading}
        />

        <label className=" text-white">Parol</label>
        <input
          type="password"
          className="w-full p-3 mb-4 rounded bg-[#1b1b1b] border border-gray-700"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Parol kiriting"
          disabled={loading}
        />

        <button
          onClick={handleSubmit}
          disabled={loading || !email || !password}
          className={`w-full py-3 rounded-lg font-semibold ${
            loading
              ? 'bg-gray-500 cursor-not-allowed'
              : 'bg-white text-black hover:bg-gray-200'
          }`}
        >
          {loading ? 'Yuklanmoqda...' : 'Kirish'}
        </button>
      </div>
    </div>
  );
}
