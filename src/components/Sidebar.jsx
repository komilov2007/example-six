import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiHome,
  FiUsers,
  FiUser,
  FiBook,
  FiLayers,
  FiDollarSign,
  FiSettings,
  FiLogOut,
} from 'react-icons/fi';
import { MdPayments } from 'react-icons/md';

const menu = [
  { name: 'Asosiy', path: '/asosiy', icon: <FiHome /> },
  { name: 'Managerlar', path: '/managerlar', icon: <FiUsers /> },
  { name: 'Adminlar', path: '/adminlar', icon: <FiUser /> },
  { name: 'Ustozlar', path: '/ustozlar', icon: <FiUser /> },
  { name: 'Studentlar', path: '/studentlar', icon: <FiUsers /> },
  { name: 'Guruhlar', path: '/guruhlar', icon: <FiLayers /> },
  { name: 'Kurslar', path: '/kurslar', icon: <FiBook /> },
  { name: 'Payment', path: '/payment', icon: <MdPayments /> },
];

const otherMenu = [
  { name: 'Sozlamalar', path: '/sozlamalar', icon: <FiSettings /> },
  { name: 'Profile', path: '/profile', icon: <FiUser /> },
];

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col gap-1">
      {/* Logo */}
      <h1 className="text-xl font-bold mb-6 text-black">Admin CRM</h1>

      {/* Menu */}
      <p className="text-gray-600 mb-2 text-[19px] font-bold">Menu</p>
      <nav className="space-y-1 text-[19px]">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg transition
               ${
                 isActive
                   ? 'bg-gray-100 text-black'
                   : 'hover:bg-gray-100 text-black'
               }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Boshqalar */}
      <div className="mt-6">
        <p className="text-gray-600 font-bold mb-2 text-[20px]">Boshqalar</p>
        <nav className="space-y-1 text-[19px]">
          {otherMenu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg transition
                 ${
                   isActive
                     ? 'bg-gray-100 text-black'
                     : 'hover:bg-gray-100 text-black'
                 }`
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom actions */}
      <div className="mt-auto pt-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-red-500 hover:bg-red-100 transition"
        >
          <FiLogOut />
          Chiqish
        </button>
      </div>
    </aside>
  );
}
