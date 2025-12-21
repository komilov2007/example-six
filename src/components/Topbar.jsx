import { FiUser, FiUsers } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { CgProfile } from 'react-icons/cg';

export default function Topbar() {
  const { logout } = useAuth();

  return (
    <header className="h-16 border-b border-gray-200 flex justify-between items-center px-6 bg-white">
      <span className="text-black text-[20px] font-semibold">Dashboard</span>
      <div className="text-black font-medium hover:text-red-700 transition">
        <div className="flex">
          <div className="flex flex-col">
            <span className="text-[20px]">Olimbek Olimov</span>
            <div className="flex items-center">
              <span className="ml-10">
                <FiUsers />
              </span>
              <span>Managerlar</span>
            </div>
          </div>
          <span className="items-center mt-1 ml-1 text-[40px]">
            <CgProfile />
          </span>
        </div>
      </div>
    </header>
  );
}
