import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function AdminsPage() {
  const { token } = useAuth();

  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [open, setOpen] = useState(false);
  const [newAdmin, setNewAdmin] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });

  const fetchAdmins = async () => {
    try {
      const res = await axios.get(
        'https://admin-crm.onrender.com/api/staff/all-admins',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAdmins(res.data.data || []);
    } catch (error) {
      console.error('Adminlarni olishda xato:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, [token]);

  const filteredAdmins = admins.filter((admin) => {
    const fullName = `${admin.first_name || ''} ${
      admin.last_name || ''
    }`.toLowerCase();

    const matchesSearch = fullName.includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'All' ? true : admin.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleAddAdmin = async () => {
    if (!newAdmin.firstName || !newAdmin.lastName || !newAdmin.email) return;

    try {
      await axios.post(
        'https://admin-crm.onrender.com/api/staff/create-admin',
        newAdmin,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchAdmins();
      setOpen(false);
      setNewAdmin({ firstName: '', lastName: '', email: '' });
    } catch (error) {
      console.error('Admin qo‘shishda xato:', error);
    }
  };

  if (loading) {
    return <div className="p-6 text-black">Yuklanmoqda...</div>;
  }

  return (
    <div className="min-h-screen p-6 bg-white text-black">
      <h1 className="text-2xl font-bold mb-6">Adminlar ro‘yxati</h1>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Ism bo‘yicha qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-gray-100 text-black placeholder-gray-500 px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-gray-100 text-black px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="All">Barchasi</option>
            <option value="faol">Faol</option>
            <option value="ta'tilda">Ta'tilda</option>
            <option value="ishdan bo'shatilgan">Ishdan bo‘shatilgan</option>
          </select>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-black text-white px-4 py-2 rounded font-medium hover:bg-blue-700 transition"
        >
          + Admin qo‘shish
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left border-b border-gray-300">Ism</th>
              <th className="p-3 text-left border-b border-gray-300">
                Familiya
              </th>
              <th className="p-3 text-left border-b border-gray-300">Email</th>
              <th className="p-3 text-left border-b border-gray-300">Rol</th>
              <th className="p-3 text-left border-b border-gray-300">Holat</th>
            </tr>
          </thead>

          <tbody>
            {filteredAdmins.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="p-4 text-center text-gray-500 border-b border-gray-200"
                >
                  Ma’lumot topilmadi
                </td>
              </tr>
            ) : (
              filteredAdmins.map((admin) => (
                <tr
                  key={admin.id}
                  className="border-b border-gray-200 hover:bg-gray-100"
                >
                  <td className="p-3">{admin.first_name || '-'}</td>
                  <td className="p-3">{admin.last_name || '-'}</td>
                  <td className="p-3">{admin.email}</td>
                  <td className="p-3">{admin.role}</td>
                  <td className="p-3 capitalize">{admin.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white text-black p-6 rounded w-full max-w-md shadow-lg">
            <h2 className="text-lg font-bold mb-4">Admin qo‘shish</h2>

            <input
              className="border border-gray-300 p-2 w-full mb-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Ism"
              value={newAdmin.firstName}
              onChange={(e) =>
                setNewAdmin({ ...newAdmin, firstName: e.target.value })
              }
            />

            <input
              className="border border-gray-300 p-2 w-full mb-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Familiya"
              value={newAdmin.lastName}
              onChange={(e) =>
                setNewAdmin({ ...newAdmin, lastName: e.target.value })
              }
            />

            <input
              className="border border-gray-300 p-2 w-full mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Email"
              value={newAdmin.email}
              onChange={(e) =>
                setNewAdmin({ ...newAdmin, email: e.target.value })
              }
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 transition"
              >
                Bekor
              </button>
              <button
                onClick={handleAddAdmin}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
